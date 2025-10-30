import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import AppointmentForm from './_components/appointment-form'

export default async function BookAppointmentPage({
  params: { lang },
}: {
  params: { lang: Locale }
}) {
  const dictionary = await getDictionary(lang)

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
      <AppointmentForm dictionary={dictionary} lang={lang} />
    </div>
  )
}
