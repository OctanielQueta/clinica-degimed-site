import { getDictionary } from '@/lib/get-dictionary'
import { i18n, type Locale } from '@/i18n-config'
import { blogPosts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export default async function BlogPostPage({ 
  params: { lang, slug } 
}: { 
  params: { lang: Locale, slug: string } 
}) {
  const dictionary = await getDictionary(lang);
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    notFound();
  }

  const postContent = dictionary.blog.posts[slug as keyof typeof dictionary.blog.posts];
  const postImage = PlaceHolderImages.find(img => img.id === post.imageId);

  return (
    <article className="container py-16 lg:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline">{postContent.title}</h1>
          <p className="text-muted-foreground mt-4 text-lg">{postContent.summary}</p>
        </div>
        
        {postImage && (
          <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg mb-12">
            <Image
              src={postImage.imageUrl}
              alt={postContent.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              data-ai-hint={postImage.imageHint}
              priority
            />
          </div>
        )}
        
        <div 
            className="prose lg:prose-lg max-w-none text-muted-foreground space-y-6"
            dangerouslySetInnerHTML={{ __html: postContent.content }}
        />
      </div>
    </article>
  )
}

export async function generateStaticParams() {
    const paths = i18n.locales.flatMap(locale => 
        blogPosts.map(post => ({
            lang: locale,
            slug: post.slug
        }))
    );
    return paths;
}
