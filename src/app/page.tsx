'use client';

import { useActionState, useRef, useEffect, useState } from 'react';
import DOMPurify from 'dompurify';
import { generateCreativeDescriptionsAction } from '@/app/actions';
import { generateEcommContentAction } from '@/app/actions';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, PackagePlus, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [state, formAction, isPending] = useActionState(
    generateCreativeDescriptionsAction.bind(null, geminiApiKey),
    null
  );

  const [ecommContentState, generateEcommContentFormAction, isEcommContentPending] = useActionState(
    generateEcommContentAction,
    null
  );
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message && !state.descriptions) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 container mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Creative Product Description Writer</CardTitle>
            <CardDescription>
              Enter your Gemini API Key below, or <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">get a free one here</a>.
            </CardDescription>
            <Input
              type="password"
              placeholder="YOUR_GEMINI_API_KEY"
              value={geminiApiKey || 'AIzaSyC8yEpzexicj1CIy2gQ9z5Bv2N7l2apKqU'}
              onChange={(e) => setGeminiApiKey(e.target.value)}
              className="mt-2"
            />
            <CardDescription className="mt-4">
              Enter a product name, and we'll generate five creative descriptions for you, inspired by top e-commerce sites.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={formRef} action={formAction} className="flex flex-col sm:flex-row items-start gap-2">
              <div className="w-full relative flex items-center">
                <PackagePlus className="absolute left-3 w-5 h-5 text-muted-foreground" />
                <Input
                  name="productName"
                  type="text"
                  placeholder="e.g. Panasonic Hair Straightener"
                  className="pl-10 w-full"
                  required
                />
              </div>
              <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Descriptions
                  </>
                )}
              </Button>
            </form>
            {state?.errors?.productName && (
              <p className="text-sm text-destructive mt-2">{state.errors.productName[0]}</p>
            )}
          </CardContent>
        </Card>

        {isPending && (
          <div className="space-y-4">
             <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Generating Descriptions for "{state?.productName}"...</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="p-4 border rounded-lg bg-muted/50 animate-pulse">
                    <div className="h-4 bg-muted-foreground/20 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-muted-foreground/20 rounded w-full"></div>
                    <div className="h-4 bg-muted-foreground/20 rounded w-1/2 mt-1"></div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {state?.descriptions && state.descriptions.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Generated Descriptions for "{state.productName}"</CardTitle>
              <CardDescription>Here are 5 creative descriptions for your product.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {state.descriptions.map((desc, index) => (
                <div key={index} className="p-4 border rounded-lg shadow-sm bg-card transition-all hover:shadow-md">
                  <p
                    className="text-card-foreground"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(
                        `<p>${desc.replace(/\r?\n\s*\r?\n/g, '</p><p>').replace(/\r?\n/g, '<br />')}</p>`
                      ),
                    }}
                  ></p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        </main>
      </div>
    );
  }
