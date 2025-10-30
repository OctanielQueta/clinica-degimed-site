import Link from 'next/link';
import { Logo } from '@/components/icons/logo';
import LanguageSwitcher from '@/components/language-switcher';
import { Button } from '@/components/ui/button';
import { getDictionary } from '@/lib/get-dictionary';
import { Locale } from '@/i18n-config';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export default async function Header({ lang }: { lang: Locale }) {
  const dictionary = await getDictionary(lang);
  const navItems = [
    { href: `/${lang}/`, label: dictionary.header.home },
    { href: `/${lang}/about`, label: dictionary.header.about },
    { href: `/${lang}/services`, label: dictionary.header.services },
    { href: `/${lang}/team`, label: dictionary.header.team },
    { href: `/${lang}/blog`, label: dictionary.header.blog },
    { href: `/${lang}/contact`, label: dictionary.header.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href={`/${lang}`} className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navItems.map(item => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <div className="mt-6">
                    <Link href={`/${lang}`} className="mb-8 flex items-center space-x-2">
                        <Logo />
                    </Link>
                    <nav className="grid gap-6 text-lg font-medium">
                        {navItems.map(item => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                        >
                            {item.label}
                        </Link>
                        ))}
                    </nav>
                </div>
            </SheetContent>
          </Sheet>
        </div>


        <div className="flex flex-1 items-center justify-end space-x-2">
          <LanguageSwitcher />
          <Button asChild>
            <Link href={`/${lang}/book-appointment`}>{dictionary.header.book_appointment}</Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
             <Link href={`/${lang}/login`}>{dictionary.header.login}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
