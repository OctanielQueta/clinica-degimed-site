'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext } from '@/components/ui/pagination';
import type { Locale } from '@/i18n-config';

type BlogPost = {
  id: number;
  slug: string;
  imageId: string;
  title: string;
  summary: string;
};

type BlogPreviewProps = {
  dictionary: {
    title: string;
    subtitle: string;
    read_more: string;
    previous_page: string;
    next_page: string;
    no_posts: string;
  };
  lang: Locale;
  posts: BlogPost[];
  currentPage: number;
  totalPages: number;
};

export default function BlogPreview({ dictionary, lang, posts, currentPage, totalPages }: BlogPreviewProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">{dictionary.title}</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">{dictionary.subtitle}</p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center text-muted-foreground py-16">
            <p>{dictionary.no_posts}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map(post => {
              const postImage = PlaceHolderImages.find(img => img.id === post.imageId) || PlaceHolderImages.find(img => img.id === 'blog-post-placeholder');
              return (
                <Card key={post.id} className="flex flex-col">
                  <CardHeader className="p-0">
                    {postImage && (
                      <Link href={`/${lang}/blog-post/${post.slug}`}>
                        <div className="relative h-48 w-full">
                          <Image
                            src={postImage.imageUrl}
                            alt={post.title}
                            fill
                            className="object-cover rounded-t-lg"
                            sizes="(max-width: 768px) 100vw, 33vw"
                            data-ai-hint={postImage.imageHint}
                          />
                        </div>
                      </Link>
                    )}
                  </CardHeader>
                  <CardContent className="pt-6 flex-grow">
                    <CardTitle className="text-xl hover:text-primary">
                      <Link href={`/${lang}/blog-post/${post.slug}`}>{post.title}</Link>
                    </CardTitle>
                    <p className="mt-2 text-muted-foreground">{post.summary}</p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="secondary">
                      <Link href={`/${lang}/blog-post/${post.slug}`}>{dictionary.read_more}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        )}
        
        {totalPages > 1 && (
            <Pagination className="mt-12">
            <PaginationContent>
                <PaginationItem>
                {currentPage > 1 ? (
                    <PaginationPrevious href={`/${lang}/blog?page=${currentPage - 1}`}>
                        {dictionary.previous_page}
                    </PaginationPrevious>
                ) : (
                    <PaginationPrevious className="pointer-events-none opacity-50" href="#">
                        {dictionary.previous_page}
                    </PaginationPrevious>
                )}
                </PaginationItem>
                <PaginationItem>
                {currentPage < totalPages ? (
                    <PaginationNext href={`/${lang}/blog?page=${currentPage + 1}`}>
                        {dictionary.next_page}
                    </PaginationNext>
                ) : (
                    <PaginationNext className="pointer-events-none opacity-50" href="#">
                        {dictionary.next_page}
                    </PaginationNext>
                )}
                </PaginationItem>
            </PaginationContent>
            </Pagination>
        )}

      </div>
    </section>
  );
}
