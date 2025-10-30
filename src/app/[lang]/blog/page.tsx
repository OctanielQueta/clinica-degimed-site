import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import BlogPreview from '../_components/blog-preview';

export default async function BlogPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);
  
  return (
    <div className="bg-background">
       <BlogPreview dictionary={dictionary.blog} lang={lang} />
    </div>
  )
}
