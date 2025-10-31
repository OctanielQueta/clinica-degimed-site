import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import Image from 'next/image';

export default async function AboutPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);

  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">{dictionary.about.title}</h1>
        <p className="text-primary mt-2 text-xl">{dictionary.about.subtitle}</p>
      </div>
      <div className="max-w-4xl mx-auto">
        <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg mb-12">
            <Image
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxkb2N0b3IlMjBwYXRpZW50fGVufDB8fHx8MTc2MTg5MTM3OHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="A friendly doctor consulting with a patient."
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
              data-ai-hint="doctor patient"
            />
        </div>
        <div className="prose lg:prose-lg max-w-none text-muted-foreground space-y-6">
            <p>{dictionary.about.paragraph1}</p>
            <p>{dictionary.about.paragraph2}</p>
            <p>O nosso compromisso com a excelência reflecte-se em todos os aspectos da nossa clínica, desde o ambiente acolhedor até à utilização de tecnologia médica de ponta. Esforçamo-nos por ser uma referência em cuidados de saúde em Angola.</p>
        </div>
      </div>
    </div>
  )
}
