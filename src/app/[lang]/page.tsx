import { Locale } from "@/i18n-config";
import { getDictionary } from "@/lib/get-dictionary";
import Hero from "./_components/hero";
import Services from "./_components/services";
import AboutPreview from "./_components/about-preview";
import TeamPreview from "./_components/team-preview";
import ContactSection from "./_components/contact-section";

export default async function Home({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const dictionary = await getDictionary(lang);

  return (
    <div>
      <Hero dictionary={dictionary.hero} lang={lang}/>
      <Services dictionary={dictionary} lang={lang} />
      <AboutPreview dictionary={dictionary.about} lang={lang} />
      <TeamPreview dictionary={dictionary} lang={lang} />
      <ContactSection dictionary={dictionary.contact} />
    </div>
  );
}
