import Image from 'next/image';
import { team, getServiceInfo, services } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { Locale } from '@/i18n-config';

type TeamPreviewProps = {
  dictionary: any;
  lang: Locale;
};

export default function TeamPreview({ dictionary, lang }: TeamPreviewProps) {
  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">{dictionary.team.title}</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">{dictionary.team.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map(member => {
            const memberImage = PlaceHolderImages.find(img => img.id === member.imageId);
            const { title: specialty } = getServiceInfo(member.specialtyKey, dictionary);
            const service = services.find(s => s.id === member.specialtyKey);
            
            const appointmentLink = `/${lang}/book-appointment${service ? `?service=${service.slug}` : ''}`;

            return (
              <Card key={member.id} className="text-center flex flex-col">
                <CardContent className="pt-6 flex-grow">
                  {memberImage && (
                    <div className="relative h-32 w-32 mx-auto rounded-full overflow-hidden">
                      <Image
                        src={memberImage.imageUrl}
                        alt={member.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                        data-ai-hint={memberImage.imageHint}
                      />
                    </div>
                  )}
                  <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
                  <p className="text-sm text-primary">{specialty}</p>
                </CardContent>
                <CardFooter>
                   <Button asChild variant="outline" className="w-full">
                     <Link href={appointmentLink}>{dictionary.team.book_with} {member.name.split(' ')[0]}</Link>
                   </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
