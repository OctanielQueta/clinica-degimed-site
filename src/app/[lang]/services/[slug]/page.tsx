import { getDictionary } from '@/lib/get-dictionary'
import { i18n, type Locale } from '@/i18n-config'
import { notFound } from 'next/navigation'
import { services, getServiceInfo, team } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default async function ServiceDetailPage({ 
  params: { lang, slug } 
}: { 
  params: { lang: Locale, slug: string } 
}) {
  const service = services.find(s => s.slug === slug);

  if (!service) {
    notFound();
  }
  
  const dictionary = await getDictionary(lang)
  
  const { title, long_description } = getServiceInfo(service.id, dictionary);

  const specialists = team.filter(member => member.specialtyKey === service.id);

  return (
    <div className="container py-16 lg:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
            <div className="bg-primary/10 text-primary p-4 rounded-full">
                <service.icon className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-bold font-headline">{title}</h1>
        </div>
        
        <div className="prose lg:prose-lg max-w-none text-muted-foreground space-y-6 mb-12">
          <p>{long_description}</p>
        </div>

        {specialists.length > 0 && (
            <div className='mb-12'>
                <h2 className="text-2xl font-bold font-headline mb-6">{dictionary.services.specialists_title}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {specialists.map(member => {
                    const memberImage = PlaceHolderImages.find(p => p.id === member.imageId);
                    const { title: specialty } = getServiceInfo(member.specialtyKey, dictionary);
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
                    </Card>
                    );
                })}
                </div>
            </div>
        )}

        <div className="text-center bg-card p-8 rounded-lg">
            <h2 className="text-2xl font-bold font-headline">{dictionary.services.book_now_title.replace('{service}', title)}</h2>
            <p className="text-muted-foreground mt-2 mb-6 max-w-xl mx-auto">{dictionary.services.book_now_subtitle}</p>
            <Button asChild size="lg">
                <Link href={`/${lang}/book-appointment?service=${service.slug}`}>{dictionary.header.book_appointment}</Link>
            </Button>
        </div>

      </div>
    </div>
  )
}

export async function generateStaticParams() {
  const paths = i18n.locales.flatMap(locale => 
    services.map(service => ({
      lang: locale,
      slug: service.slug
    }))
  );
  return paths;
}
