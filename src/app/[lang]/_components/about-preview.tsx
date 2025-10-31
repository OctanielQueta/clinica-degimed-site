import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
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
          <Image
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxkb2N0b3IlMjBwYXRpZW50fGVufDB8fHx8MTc2MTg5MTM3OHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="A friendly doctor consulting with a patient."
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            data-ai-hint="doctor patient"
          />
        </div>
      </div>
    </section>
  );
}
