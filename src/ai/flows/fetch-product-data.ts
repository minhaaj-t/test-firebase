import {chromium, Browser, Page} from 'playwright';
import {z} from 'genkit';
import {initializeGenkit} from "@/ai/genkit";

const FetchProductDataInputSchema = z.object({
  url: z.string().url().describe('The URL of the product page to scrape.'),
});
export type FetchProductDataInput = z.infer<typeof FetchProductDataInputSchema>;

const ProductDataOutputSchema = z.object({
  title: z.string().describe('The title of the product page.'),
  description: z.string().describe('The main description content from the product page.'),
  brand: z.string().optional().describe('The brand name of the product.'),
  category: z.string().optional().describe('The category of the product.'),
});
export type ProductDataOutput = z.infer<typeof ProductDataOutputSchema>;

export async function fetchProductData(input: FetchProductDataInput): Promise<ProductDataOutput> {
  const ai = initializeGenkit();
  let browser: Browser | undefined;

  try {
    browser = await chromium.launch();
    const page: Page = await browser.newPage();
    await page.goto(input.url, { waitUntil: 'domcontentloaded' });

    // Extract title
    const title = await page.title();

    // Try to extract brand and category using various methods
    let brand: string | undefined;
    let category: string | undefined;

    // Method 1: Schema.org (JSON-LD) data
    const schemaData = await page.evaluate(() => {
      const scriptTags = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
      for (const script of scriptTags) {
        try {
          const json = JSON.parse(script.textContent || '{}');
          if (json['@type'] === 'Product' || json['@type'] === 'WebPage') {
            return json;
          }
        } catch (e) {
          // Ignore parsing errors
        }
      }
      return null;
    });

    if (schemaData) {
      if (schemaData.brand && typeof schemaData.brand.name === 'string') {
        brand = schemaData.brand.name;
      } else if (typeof schemaData.brand === 'string') {
        brand = schemaData.brand;
      }
      if (schemaData.category && typeof schemaData.category === 'string') {
        category = schemaData.category;
      }
    }

    // Method 2: Meta tags
    if (!brand) {
      const ogBrand = await page.$eval('meta[property="product:brand"]', (el: Element) => el.getAttribute('content'), { timeout: 1000 }).catch(() => null);
      if (ogBrand) brand = ogBrand;
    }
    if (!category) {
      const ogCategory = await page.$eval('meta[property="product:category"]', (el: Element) => el.getAttribute('content'), { timeout: 1000 }).catch(() => null);
      if (ogCategory) category = ogCategory;
    }
    if (!category) {
      const twitterCategory = await page.$eval('meta[name="twitter:product:category"]', (el: Element) => el.getAttribute('content'), { timeout: 1000 }).catch(() => null);
      if (twitterCategory) category = twitterCategory;
    }

    // Method 3: Common HTML elements and attributes (more specific selectors can be added as needed)
    if (!brand) {
      brand = await page.$eval('[itemprop="brand"]', (el: Element) => (el as HTMLElement).innerText.trim(), { timeout: 1000 }).catch(() => null);
    }
    if (!category) {
      category = await page.$eval('[itemprop="category"]', (el: Element) => (el as HTMLElement).innerText.trim(), { timeout: 1000 }).catch(() => null);
    }
    if (!brand) {
      brand = await page.$eval('.product-brand', (el: Element) => (el as HTMLElement).innerText.trim(), { timeout: 1000 }).catch(() => null);
    }
    if (!category) {
      category = await page.$eval('.product-category', (el: Element) => (el as HTMLElement).innerText.trim(), { timeout: 1000 }).catch(() => null);
    }

    // Extract main description content
    // Prioritize common description selectors, then fallback to body text
    let description: string | undefined;
    description = await page.$eval('meta[name="description"]', (el: Element) => el.getAttribute('content'), { timeout: 1000 }).catch(() => null);
    if (!description) {
      description = await page.$eval('[itemprop="description"]', (el: Element) => (el as HTMLElement).innerText.trim(), { timeout: 1000 }).catch(() => null);
    }
    if (!description) {
      description = await page.$eval('.product-description', (el: Element) => (el as HTMLElement).innerText.trim(), { timeout: 1000 }).catch(() => null);
    }
    if (!description) {
      description = await page.evaluate(() => document.body.innerText.substring(0, 1000)); // Limit body text to first 1000 characters
    }

    return {
      title,
      description: description || 'No description found.',
      brand: brand || 'Unknown Brand',
      category: category || 'Unknown Category',
    };
  } catch (error: any) {
    console.error(`Failed to scrape product data from ${input.url}: ${error.message}`);
    throw new Error(`Failed to scrape product data: ${error.message}`);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}