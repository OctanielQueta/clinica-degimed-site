import Link from 'next/link';
import { Logo } from '@/components/icons/logo';
import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { Button } from './ui/button';

export default async function Footer({ lang }: { lang: Locale }) {
  const dictionary = await getDictionary(lang);
  const currentYear = new Date().getFullYear();
  
  const navItems = [
    { href: `/${lang}/about`, label: dictionary.header.about },
    { href: `/${lang}/services`, label: dictionary.header.services },
    { href: `/${lang}/contact`, label: dictionary.header.contact },
    { href: `/${lang}/blog`, label: dictionary.header.blog },
  ];

  return (
    <footer className="border-t bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground">{dictionary.footer.description}</p>
          </div>
          <div>
            <h3 className="font-semibold">{dictionary.footer.quick_links}</h3>
            <ul className="mt-4 space-y-2">
              {navItems.map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">{dictionary.footer.follow_us}</h3>
            <div className="mt-4 flex space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
          <div>
             <h3 className="font-semibold">{dictionary.contact.title}</h3>
             <address className="mt-4 space-y-2 not-italic text-sm text-muted-foreground">
                <p>{dictionary.contact.address_details}</p>
                <p>{dictionary.contact.phone_title}: +244 9XX XXX XXX</p>
                <p>{dictionary.contact.email_title}: info@digihealth.co.ao</p>
             </address>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>{dictionary.footer.copyright.replace('{year}', currentYear.toString())}</p>
          <p className="mt-2">Feito por Octávio Queta</p>
        </div>
      </div>
    </footer>
  );
}
