import Header from "@/components/header";
import Footer from "@/components/footer";
import { Locale } from "@/i18n-config";
import FloatingWhatsApp from "@/components/floating-whatsapp";

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  return (
    <>
      <Header lang={params.lang} />
      <main className="flex-1">{children}</main>
      <Footer lang={params.lang} />
      <FloatingWhatsApp />
    </>
  );
}
