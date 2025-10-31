import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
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
  return (
    <section className="relative h-[60vh] min-h-[500px] w-full">
      <Image
        src="https://images.unsplash.com/photo-1631507623095-c710d184498f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxjbGluaWMlMjByZWNlcHRpb258ZW58MHx8fHwxNzYxODA2ODkzfDA&ixlib=rb-4.1.0&q=80&w=1080"
        alt="A modern and clean clinic reception area."
        fill
        className="object-cover"
        priority
        data-ai-hint="clinic reception"
      />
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
