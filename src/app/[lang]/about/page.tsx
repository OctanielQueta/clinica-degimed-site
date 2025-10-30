import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default async function AboutPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang);
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

  return (
    <div className="container py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">{dictionary.about.title}</h1>
        <p className="text-primary mt-2 text-xl">{dictionary.about.subtitle}</p>
      </div>
      <div className="max-w-4xl mx-auto">
        <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg mb-12">
            {aboutImage && (
                <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
                data-ai-hint={aboutImage.imageHint}
                />
            )}
        </div>
        <div className="prose lg:prose-lg max-w-none text-muted-foreground space-y-6">
            <p>{dictionary.about.paragraph1}</p>
            <p>{dictionary.about.paragraph2}</p>
            <p>Our commitment to excellence is reflected in every aspect of our clinic, from the welcoming atmosphere to the use of cutting-edge medical technology. We strive to be a benchmark for healthcare in Angola.</p>
        </div>
      </div>
    </div>
  )
}
