import { getDictionary } from '@/lib/get-dictionary'
import { i18n, type Locale } from '@/i18n-config'
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { notFound } from 'next/navigation';

// Mock data structure - this will be replaced with database calls
type Post = {
  id: number;
  slug: string;
  imageId: string;
  title: string;
  summary: string;
  content: string;
}

// In a real app, this would fetch from a database
async function getPost(slug: string, lang: Locale): Promise<Post | undefined> {
  // This is a temporary mock. We'll replace this later.
  return undefined;
}


export default async function BlogPostPage({ 
  params: { lang, slug } 
}: { 
  params: { lang: Locale, slug: string } 
}) {
  const dictionary = await getDictionary(lang);
  const post = await getPost(slug, lang);

  if (!post) {
    // For now, we'll just show a "not found" to avoid breaking the page
    // as we transition to a database.
    notFound();
  }

  const postImage = PlaceHolderImages.find(img => img.id === post.imageId) || PlaceHolderImages.find(img => img.id === 'blog-post-placeholder');

  return (
    <article className="container py-16 lg:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline">{post.title}</h1>
          <p className="text-muted-foreground mt-4 text-lg">{post.summary}</p>
        </div>
        
        {postImage && (
          <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg mb-12">
            <Image
              src={postImage.imageUrl}
              alt={post.title}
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
            dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </article>
  )
}

export async function generateStaticParams() {
    // We will leave this empty for now, as posts will be dynamic.
    // Next.js will generate pages on-demand.
    return [];
}
