export async function fetchProductDetails(url: string): Promise<{
  title: string;
  description: string;
  price: string;
  availability: string;
  image: string;
}> {
  return {
    title: '',
    description: '',
    price: '',
    availability: '',
    image: '',
  };
}
