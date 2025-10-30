import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import ContactSection from '../_components/contact-section';

export default async function ContactPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);

  return (
    <div className="bg-background">
        <ContactSection dictionary={dictionary.contact} />
    </div>
  )
}
