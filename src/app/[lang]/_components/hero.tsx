import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Locale } from '@/i18n-config';

type HeroProps = {
  dictionary: {
    title: string;
    subtitle: string;
    cta: string;
  };
  lang: Locale;
};

export default function Hero({ dictionary, lang }: HeroProps) {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section className="relative h-[60vh] min-h-[500px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <h1 className="text-4xl font-bold md:text-6xl font-headline">
          {dictionary.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/80">
          {dictionary.subtitle}
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href={`/${lang}/book-appointment`}>{dictionary.cta}</Link>
        </Button>
      </div>
    </section>
  );
}
