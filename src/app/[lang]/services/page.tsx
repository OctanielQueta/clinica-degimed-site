import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import Services from '../_components/services';

export default async function ServicesPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)

  return (
    <div className="bg-background">
        <Services dictionary={dictionary} lang={lang} />
    </div>
  )
}
