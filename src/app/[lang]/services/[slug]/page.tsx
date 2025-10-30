import { getDictionary } from '@/lib/get-dictionary'
import { i18n, type Locale } from '@/i18n-config'
import { notFound } from 'next/navigation'
import { services, getServiceInfo, team } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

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
  
  const augmentedDict = {
    ...dictionary,
    services: {
        ...dictionary.services,
        general_practice_title: 'Clínica Geral',
        general_practice_desc: 'Cuidados de saúde primários para todas as idades.',
        general_practice_long_desc: 'A clínica geral é o ponto de partida para o cuidado da sua saúde. Oferecemos consultas abrangentes, diagnósticos e tratamento para uma vasta gama de condições. Os nossos médicos de clínica geral coordenam o seu cuidado, encaminhando-o para especialistas quando necessário e focando-se na prevenção e no bem-estar a longo prazo.',
        cardiology_title: 'Cardiologia',
        cardiology_desc: 'Cuidado especializado para doenças do coração.',
        cardiology_long_desc: 'O nosso serviço de cardiologia dedica-se ao diagnóstico, tratamento e prevenção de doenças cardiovasculares. Com equipamentos modernos, realizamos exames como eletrocardiogramas e ecocardiogramas, e oferecemos planos de tratamento personalizados para condições como hipertensão, insuficiência cardíaca e arritmias.',
        laboratory_title: 'Laboratório',
        laboratory_desc: 'Análises clínicas precisas e rápidas.',
        laboratory_long_desc: 'O nosso laboratório de análises clínicas está equipado com tecnologia de ponta para garantir resultados rápidos e fiáveis. Realizamos uma vasta gama de exames, desde análises de sangue e urina a testes mais específicos, essenciais para um diagnóstico preciso e um acompanhamento eficaz do seu tratamento.',
        vaccination_title: 'Vacinação',
        vaccination_desc: 'Serviços de imunização para todas as idades.',
        vaccination_long_desc: 'Proteja-se a si e à sua família com o nosso serviço de vacinação. Oferecemos um calendário de vacinação completo para crianças e adultos, incluindo vacinas de rotina e para viajantes. A nossa equipa garante um processo seguro e confortável.',
        neurology_title: 'Neurologia',
        neurology_desc: 'Diagnóstico e tratamento de doenças do sistema nervoso.',
        neurology_long_desc: 'A neurologia dedica-se ao estudo e tratamento de doenças que afetam o cérebro, a medula espinhal e os nervos. Tratamos condições como enxaquecas, epilepsia, AVCs e doenças neurodegenerativas, como Parkinson e Alzheimer, com uma abordagem focada no alívio dos sintomas e na melhoria da qualidade de vida.',
        orthopedics_title: 'Ortopedia',
        orthopedics_desc: 'Cuidado para ossos, articulações e músculos.',
        orthopedics_long_desc: 'O nosso departamento de ortopedia trata lesões e doenças do sistema musculoesquelético. De fraturas e lesões desportivas a condições crónicas como a artrite, a nossa equipa de especialistas oferece tratamentos cirúrgicos e não cirúrgicos para restaurar a sua mobilidade e bem-estar.',
        pediatrics_title: 'Pediatria',
        pediatrics_desc: 'Cuidado médico especializado para crianças.',
        pediatrics_long_desc: 'A pediatria na DigiHealth Clinic oferece um cuidado completo e dedicado às crianças, desde o nascimento até à adolescência. Acompanhamos o crescimento e desenvolvimento, fornecemos vacinação e tratamos as doenças infantis mais comuns, sempre num ambiente acolhedor e amigável para os mais pequenos.',
        family_health_title: 'Saúde Familiar',
        family_health_desc: 'Cuidados de saúde contínuos para toda a família.',
        family_health_long_desc: 'O serviço de Saúde Familiar oferece um cuidado contínuo e integrado para todos os membros da sua família. O seu médico de família conhece o seu historial, compreende o contexto familiar e promove um cuidado preventivo e personalizado ao longo de todas as fases da vida.',
        pharmacy_title: 'Farmácia',
        pharmacy_desc: 'Farmácia no local para sua conveniência.',
        pharmacy_long_desc: 'Para sua maior comodidade, a DigiHealth Clinic dispõe de uma farmácia no local. Aqui pode aviar as suas receitas imediatamente após a consulta e encontrar uma gama de produtos de saúde e bem-estar, com o aconselhamento de farmacêuticos qualificados.',
    }
  };
  if (lang === 'en') {
      augmentedDict.services = {
        ...dictionary.services,
        general_practice_title: 'General Practice',
        general_practice_desc: 'Comprehensive primary care for all ages.',
        general_practice_long_desc: 'General practice is the starting point for your healthcare. We offer comprehensive consultations, diagnostics, and treatment for a wide range of conditions. Our general practitioners coordinate your care, referring you to specialists when necessary and focusing on long-term prevention and wellness.',
        cardiology_title: 'Cardiology',
        cardiology_desc: 'Specialized care for heart conditions.',
        cardiology_long_desc: 'Our cardiology service is dedicated to the diagnosis, treatment, and prevention of cardiovascular diseases. With modern equipment, we perform tests like electrocardiograms and echocardiograms, and offer personalized treatment plans for conditions such as hypertension, heart failure, and arrhythmias.',
        laboratory_title: 'Laboratory',
        laboratory_desc: 'Accurate and fast clinical analysis.',
        laboratory_long_desc: 'Our clinical analysis laboratory is equipped with state-of-the-art technology to ensure fast and reliable results. We perform a wide range of tests, from blood and urine analysis to more specific tests, essential for an accurate diagnosis and effective monitoring of your treatment.',
        vaccination_title: 'Vaccination',
        vaccination_desc: 'Immunization services for all ages.',
        vaccination_long_desc: 'Protect yourself and your family with our vaccination service. We offer a complete vaccination schedule for children and adults, including routine and travel vaccines. Our team ensures a safe and comfortable process.',
        neurology_title: 'Neurology',
        neurology_desc: 'Diagnosis and treatment of nervous system disorders.',
        neurology_long_desc: 'Neurology is dedicated to the study and treatment of diseases affecting the brain, spinal cord, and nerves. We treat conditions such as migraines, epilepsy, strokes, and neurodegenerative diseases like Parkinson\'s and Alzheimer\'s, with an approach focused on symptom relief and improving quality of life.',
        orthopedics_title: 'Orthopedics',
        orthopedics_desc: 'Care for bones, joints, and muscles.',
        orthopedics_long_desc: 'Our orthopedics department treats injuries and diseases of the musculoskeletal system. From fractures and sports injuries to chronic conditions like arthritis, our team of specialists offers surgical and non-surgical treatments to restore your mobility and well-being.',
        pediatrics_title: 'Pediatrics',
        pediatrics_desc: 'Specialized medical care for children.',
        pediatrics_long_desc: 'Pediatrics at DigiHealth Clinic offers complete and dedicated care for children, from birth to adolescence. We monitor growth and development, provide vaccinations, and treat the most common childhood illnesses, always in a welcoming and friendly environment for the little ones.',
        family_health_title: 'Family Health',
        family_health_desc: 'Continuous healthcare for the entire family.',
        family_health_long_desc: 'The Family Health service offers continuous and integrated care for all members of your family. Your family doctor knows your history, understands the family context, and promotes preventive and personalized care throughout all stages of life.',
        pharmacy_title: 'Pharmacy',
        pharmacy_desc: 'On-site pharmacy for your convenience.',
        pharmacy_long_desc: 'For your convenience, DigiHealth Clinic has an on-site pharmacy. Here you can fill your prescriptions immediately after your consultation and find a range of health and wellness products, with the advice of qualified pharmacists.',
      }
  }
  
  const { title, long_description } = getServiceInfo(service.id, augmentedDict);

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
                    const memberImage = PlaceHolderImages.find(img => img.id === member.imageId);
                    const { title: specialty } = getServiceInfo(member.specialtyKey, augmentedDict);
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
                <Link href={`/${lang}/book-appointment`}>{dictionary.header.book_appointment}</Link>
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
