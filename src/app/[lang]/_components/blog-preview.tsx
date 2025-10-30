import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/i18n-config';

type BlogPreviewProps = {
  dictionary: {
    title: string;
    subtitle: string;
    read_more: string;
    posts: {
      [key: string]: {
        title: string;
        summary: string;
      };
    };
  };
  lang: Locale;
};

export default function BlogPreview({ dictionary, lang }: BlogPreviewProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">{dictionary.title}</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">{dictionary.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map(post => {
            const postImage = PlaceHolderImages.find(img => img.id === post.imageId);
            const postContent = dictionary.posts[post.slug];
            return (
              <Card key={post.id} className="flex flex-col">
                <CardHeader className="p-0">
                  {postImage && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={postImage.imageUrl}
                        alt={postContent.title}
                        fill
                        className="object-cover rounded-t-lg"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        data-ai-hint={postImage.imageHint}
                      />
                    </div>
                  )}
                </CardHeader>
                <CardContent className="pt-6 flex-grow">
                  <CardTitle className="text-xl">{postContent.title}</CardTitle>
                  <p className="mt-2 text-muted-foreground">{postContent.summary}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="secondary">
                    <Link href={`/${lang}/blog/${post.slug}`}>{dictionary.read_more}</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
