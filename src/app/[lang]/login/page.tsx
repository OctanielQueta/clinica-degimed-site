import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default async function LoginPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)

  return (
    <div className="container flex min-h-[calc(100vh-10rem)] items-center justify-center py-12">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">{dictionary.login.title}</CardTitle>
          <CardDescription>{dictionary.login.subtitle}</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{dictionary.login.email_label}</Label>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{dictionary.login.password_label}</Label>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full">{dictionary.login.submit_button}</Button>
          </form>
          <div className="mt-4 text-center text-sm">
            {dictionary.login.no_account}{' '}
            <Link href="#" className="underline">
              {dictionary.login.sign_up}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
