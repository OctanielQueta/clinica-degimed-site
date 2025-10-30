import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import TeamPreview from '../_components/team-preview';

export default async function TeamPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)

  const augmentedDict = {
    ...dictionary,
    services: {
        ...dictionary.services,
        general_practice_title: 'Clínica Geral',
        cardiology_title: 'Cardiologia',
        laboratory_title: 'Laboratório',
        vaccination_title: 'Vacinação',
        neurology_title: 'Neurologia',
        orthopedics_title: 'Ortopedia',
        pediatrics_title: 'Pediatria',
        family_health_title: 'Saúde Familiar',
        pharmacy_title: 'Farmácia',
    }
  };
  if (lang === 'en') {
      augmentedDict.services = {
        ...dictionary.services,
        general_practice_title: 'General Practice',
        cardiology_title: 'Cardiology',
        laboratory_title: 'Laboratory',
        vaccination_title: 'Vaccination',
        neurology_title: 'Neurology',
        orthopedics_title: 'Orthopedics',
        pediatrics_title: 'Pediatrics',
        family_health_title: 'Family Health',
        pharmacy_title: 'Pharmacy',
      }
  }

  return (
    <div className="bg-background">
      <TeamPreview dictionary={augmentedDict} lang={lang} />
    </div>
  )
}