import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import TeamPreview from '../_components/team-preview';

export default async function TeamPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)

  return (
    <div className="bg-background">
      <TeamPreview dictionary={dictionary.team} lang={lang} />
    </div>
  )
}
