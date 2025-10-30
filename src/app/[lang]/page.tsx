import { Locale } from "@/i18n-config";
import { getDictionary } from "@/lib/get-dictionary";
import Hero from "./_components/hero";
import Services from "./_components/services";
import AboutPreview from "./_components/about-preview";
import TeamPreview from "./_components/team-preview";
import BlogPreview from "./_components/blog-preview";
import ContactSection from "./_components/contact-section";

export default async function Home({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const dictionary = await getDictionary(lang);

  const augmentedDict = {
    ...dictionary,
    services: {
        ...dictionary.services,
        general_practice_title: 'Clínica Geral',
        general_practice_desc: 'Cuidados de saúde primários para todas as idades.',
        cardiology_title: 'Cardiologia',
        cardiology_desc: 'Cuidado especializado para doenças do coração.',
        laboratory_title: 'Laboratório',
        laboratory_desc: 'Análises clínicas precisas e rápidas.',
        vaccination_title: 'Vacinação',
        vaccination_desc: 'Serviços de imunização para todas as idades.',
        neurology_title: 'Neurologia',
        neurology_desc: 'Diagnóstico e tratamento de doenças do sistema nervoso.',
        orthopedics_title: 'Ortopedia',
        orthopedics_desc: 'Cuidado para ossos, articulações e músculos.',
        pediatrics_title: 'Pediatria',
        pediatrics_desc: 'Cuidado médico especializado para crianças.',
        family_health_title: 'Saúde Familiar',
        family_health_desc: 'Cuidados de saúde contínuos para toda a família.',
        pharmacy_title: 'Farmácia',
        pharmacy_desc: 'Farmácia no local para sua conveniência.',
    }
  };
  if (lang === 'en') {
      augmentedDict.services = {
        ...dictionary.services,
        general_practice_title: 'General Practice',
        general_practice_desc: 'Comprehensive primary care for all ages.',
        cardiology_title: 'Cardiology',
        cardiology_desc: 'Specialized care for heart conditions.',
        laboratory_title: 'Laboratory',
        laboratory_desc: 'Accurate and fast clinical analysis.',
        vaccination_title: 'Vaccination',
        vaccination_desc: 'Immunization services for all ages.',
        neurology_title: 'Neurology',
        neurology_desc: 'Diagnosis and treatment of nervous system disorders.',
        orthopedics_title: 'Orthopedics',
        orthopedics_desc: 'Care for bones, joints, and muscles.',
        pediatrics_title: 'Pediatrics',
        pediatrics_desc: 'Specialized medical care for children.',
        family_health_title: 'Family Health',
        family_health_desc: 'Continuous healthcare for the entire family.',
        pharmacy_title: 'Pharmacy',
        pharmacy_desc: 'On-site pharmacy for your convenience.',
      }
  }

  return (
    <div>
      <Hero dictionary={dictionary.hero} lang={lang}/>
      <Services dictionary={augmentedDict} />
      <AboutPreview dictionary={dictionary.about} lang={lang} />
      <TeamPreview dictionary={dictionary.team} lang={lang} />
      <BlogPreview dictionary={dictionary.blog} lang={lang}/>
      <ContactSection dictionary={dictionary.contact} />
    </div>
  );
}
