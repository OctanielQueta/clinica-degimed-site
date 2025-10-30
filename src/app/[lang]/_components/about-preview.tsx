import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Locale } from '@/i18n-config';

type AboutPreviewProps = {
  dictionary: {
    title: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
    cta: string;
  };
  lang: Locale;
};

export default function AboutPreview({ dictionary, lang }: AboutPreviewProps) {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

  return (
    <section className="py-16 lg:py-24">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold font-headline">{dictionary.title}</h2>
          <p className="text-primary mt-1 text-lg">{dictionary.subtitle}</p>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>{dictionary.paragraph1}</p>
            <p>{dictionary.paragraph2}</p>
          </div>
          <Button asChild size="lg" className="mt-8">
            <Link href={`/${lang}/team`}>{dictionary.cta}</Link>
          </Button>
        </div>
        <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-lg">
          {aboutImage && (
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint={aboutImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}
