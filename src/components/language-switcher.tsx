'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { i18n } from '@/i18n-config'
import { Button } from '@/components/ui/button'

export default function LanguageSwitcher() {
  const pathName = usePathname()

  const redirectedPathName = (locale: string) => {
    if (!pathName) return '/'
    const segments = pathName.split('/')
    segments[1] = locale
    return segments.join('/')
  }

  return (
    <div className="flex items-center gap-1">
      {i18n.locales.map(locale => {
        const currentLocale = pathName.split('/')[1];
        const isActive = currentLocale === locale;
        return (
          <Button
            key={locale}
            variant={isActive ? 'secondary' : 'ghost'}
            size="sm"
            asChild
            className="text-xs"
          >
            <Link href={redirectedPathName(locale)}>{locale.toUpperCase()}</Link>
          </Button>
        )
      })}
    </div>
  )
}
