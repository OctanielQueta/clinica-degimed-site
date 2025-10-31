import Image from 'next/image';
import { team, getServiceInfo, services } from '@/lib/data';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { Locale } from '@/i18n-config';

type TeamPreviewProps = {
  dictionary: any;
  lang: Locale;
};

const teamImages: { [key: number]: { url: string, hint: string, alt: string } } = {
    1: { url: "https://images.unsplash.com/photo-1566844116408-c5f235c19f61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxtYW4lMjBkb2N0b3J8ZW58MHx8fHwxNzYxODUwOTA2fDA&ixlib=rb-4.1.0&q=80&w=1080", hint: "man doctor", alt: "Portrait of Dr. Octávio Queta." },
    2: { url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx3b21hbiUyMGRvY3RvcnxlbnwwfHx8fDE3NjE4NzM1MTN8MA&ixlib=rb-4.1.0&q=80&w=1080", hint: "woman doctor", alt: "Portrait of Dra. Nirina Kumiku." },
    3: { url: "https://images.unsplash.com/photo-1685022036259-04cf91a89af1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8ZmVtYWxlJTIwZG9jdG9yfGVufDB8fHx8MTc2MTg0MjE2NXww&ixlib=rb-4.1.0&q=80&w=1080", hint: "female doctor", alt: "Portrait of Dra. Teresa Amaro." },
    4: { url: "https://images.unsplash.com/photo-1637059824899-a441006a6875?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxtYWxlJTIwZG9jdG9yfGVufDB8fHx8MTc2MTgzMTQxMHww&ixlib=rb-4.1.0&q=80&w=1080", hint: "male doctor", alt: "Portrait of Dr. Aiuka Machado." }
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
            const memberImage = teamImages[member.id];
            const { title: specialty } = getServiceInfo(member.specialtyKey, dictionary);
            const service = services.find(s => s.id === member.specialtyKey);
            
            const appointmentLink = `/${lang}/book-appointment${service ? `?service=${service.slug}` : ''}`;

            return (
              <Card key={member.id} className="text-center flex flex-col">
                <CardContent className="pt-6 flex-grow">
                  {memberImage && (
                    <div className="relative h-32 w-32 mx-auto rounded-full overflow-hidden">
                      <Image
                        src={memberImage.url}
                        alt={member.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                        data-ai-hint={memberImage.hint}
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
