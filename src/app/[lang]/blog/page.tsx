import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import BlogPreview from '../_components/blog-preview';
import { blogPosts } from '@/lib/data';

const POSTS_PER_PAGE = 3;

export default async function BlogPage({ 
  params: { lang },
  searchParams,
}: { 
  params: { lang: Locale },
  searchParams?: { [key: string]: string | string[] | undefined }
}) {
  const dictionary = await getDictionary(lang);
  
  const currentPage = Number(searchParams?.['page'] || '1');
  const totalPages = Math.ceil(blogPosts.length / POSTS_PER_PAGE);

  const paginatedPosts = blogPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <div className="bg-background">
       <BlogPreview 
         dictionary={dictionary.blog} 
         lang={lang}
         posts={paginatedPosts}
         currentPage={currentPage}
         totalPages={totalPages}
       />
    </div>
  )
}
