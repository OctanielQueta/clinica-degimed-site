import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import AppointmentForm from './_components/appointment-form'

export default async function BookAppointmentPage({
  params: { lang },
}: {
  params: { lang: Locale }
}) {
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
    <div className="container py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">
          {dictionary.booking.title}
        </h1>
        <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
          {dictionary.booking.subtitle}
        </p>
      </div>
      <AppointmentForm dictionary={augmentedDict} lang={lang} />
    </div>
  )
}
