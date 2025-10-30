import { services, getServiceInfo } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Locale } from '@/i18n-config';

type ServicesProps = {
  dictionary: any;
  lang: Locale;
};

export default function Services({ dictionary, lang }: ServicesProps) {
  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">{dictionary.services.title}</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">{dictionary.services.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map(service => {
            const { title, description } = getServiceInfo(service.id, dictionary);
            return (
              <Card key={service.id} className="text-center flex flex-col">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                    <service.icon className="w-8 h-8" />
                  </div>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <CardTitle className="text-xl mb-2">{title}</CardTitle>
                  <p className="text-muted-foreground flex-grow">{description}</p>
                  <Button variant="link" asChild className="mt-4">
                    <Link href={`/${lang}/services/${service.slug}`}>{dictionary.services.read_more}</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
