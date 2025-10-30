import { getDictionary } from '@/lib/get-dictionary'
import { Locale } from '@/i18n-config'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default async function DashboardPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)
  const patientName = 'Maria' // Mock patient name

  const upcomingAppointments = [
    { id: 1, service: 'Cardiology', date: '2024-08-15', time: '10:30' },
    { id: 2, service: 'General Practice', date: '2024-09-02', time: '14:00' },
  ]

  const pastAppointments = [
    { id: 3, service: 'Orthopedics', date: '2024-05-20', time: '11:00' },
  ]

  return (
    <div className="container py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{dictionary.dashboard.title.replace('{name}', patientName)}</h1>
        <p className="text-muted-foreground">{dictionary.dashboard.subtitle}</p>
      </div>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>{dictionary.dashboard.upcoming_appointments}</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingAppointments.length > 0 ? (
              <ul className="space-y-4">
                {upcomingAppointments.map(appt => (
                  <li key={appt.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-semibold">{appt.service}</p>
                      <p className="text-sm text-muted-foreground">{appt.date} @ {appt.time}</p>
                    </div>
                    <Button variant="outline" size="sm" className="mt-2 sm:mt-0">{dictionary.dashboard.reschedule}</Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">{dictionary.dashboard.no_upcoming}</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{dictionary.dashboard.past_appointments}</CardTitle>
          </CardHeader>
          <CardContent>
            {pastAppointments.length > 0 ? (
              <ul className="space-y-4">
                {pastAppointments.map(appt => (
                  <li key={appt.id} className="flex items-center justify-between p-4 border rounded-lg">
                     <div>
                      <p className="font-semibold">{appt.service}</p>
                      <p className="text-sm text-muted-foreground">{appt.date} @ {appt.time}</p>
                    </div>
                     <Badge variant="secondary">Completed</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">{dictionary.dashboard.no_past}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
