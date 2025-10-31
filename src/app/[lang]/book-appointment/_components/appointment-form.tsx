'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { format } from 'date-fns'
import { enUS, pt } from 'date-fns/locale'

import { Calendar } from '@/components/ui/calendar'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { services, getServiceInfo, timeSlots } from '@/lib/data'
import { useToast } from '@/hooks/use-toast'
import { Loader2 } from 'lucide-react'
import type { Locale } from '@/i18n-config';
import { sendAppointmentConfirmation } from '@/ai/flows/automated-appointment-confirmation'

const formSchema = z.object({
  date: z.date({
    required_error: 'A date is required.',
  }),
  time: z.string({
    required_error: 'A time slot is required.',
  }),
  patientName: z.string().min(2, 'Name must be at least 2 characters.'),
  contactDetails: z.string().min(5, 'A valid contact is required.'),
  service: z.string().min(1, 'Please select a service.'),
  contactMethod: z.enum(['email', 'whatsapp']),
})

type AppointmentFormProps = {
  dictionary: any;
  lang: Locale;
  serviceSlug?: string;
}

export default function AppointmentForm({ dictionary, lang, serviceSlug }: AppointmentFormProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string | undefined>()
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const defaultService = services.find(s => s.slug === serviceSlug);
  const defaultServiceId = defaultService?.id;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        contactMethod: 'email',
        service: defaultServiceId || '',
    }
  })
  
  const locale = lang === 'en' ? enUS : pt;

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date)
    if (date) {
      form.setValue('date', date)
    }
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
    form.setValue('time', time)
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    try {
      const { date, time, ...rest } = values;
      const [hours, minutes] = time.split(':').map(Number);
      
      const combinedDateTime = new Date(date);
      combinedDateTime.setHours(hours, minutes, 0, 0);

      const timezoneOffset = combinedDateTime.getTimezoneOffset() * 60000;
      const localDateTime = new Date(combinedDateTime.getTime() - timezoneOffset);
      const appointmentDateTimeISO = localDateTime.toISOString();

      const flowInput = {
        ...rest,
        appointmentDateTime: appointmentDateTimeISO,
      };

      // Call the AI flow first to validate
      const aiResult = await sendAppointmentConfirmation(flowInput);

      if (!aiResult.confirmationSent) {
          throw new Error(aiResult.message || 'AI validation failed.');
      }
      
      // If AI validation passes, then submit to the API route
      const response = await fetch('/api/book-appointment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(flowInput),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast({
          title: dictionary.booking.success_title,
          description: dictionary.booking.success_message,
        })
        form.reset({
          patientName: '',
          contactDetails: '',
          service: '',
          contactMethod: 'email',
        });
        setSelectedDate(new Date());
        setSelectedTime(undefined);

      } else {
        throw new Error(result.message || dictionary.booking.error_message);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: dictionary.booking.error_title,
        description:
          error instanceof Error ? error.message : dictionary.booking.error_message,
      })
    } finally {
        setIsLoading(false)
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div>
        <Card>
          <CardHeader>
            <CardTitle>{dictionary.booking.select_date}</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
              locale={locale}
              className="rounded-md border"
            />
          </CardContent>
        </Card>
        {selectedDate && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>
                {dictionary.booking.available_slots.replace('{date}', format(selectedDate, 'PPP', { locale }))}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map(time => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? 'default' : 'outline'}
                    onClick={() => handleTimeSelect(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>{dictionary.booking.form_title}</CardTitle>
            <CardDescription>
              {selectedDate && selectedTime ? format(selectedDate, 'PPP', { locale }) + ` @ ${selectedTime}` : "Please select a date and time."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="patientName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{dictionary.booking.name_label}</FormLabel>
                      <FormControl>
                        <Input placeholder={dictionary.booking.name_placeholder} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contactDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{dictionary.booking.email_label} / {dictionary.booking.phone_label}</FormLabel>
                      <FormControl>
                        <Input placeholder={dictionary.booking.email_placeholder} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{dictionary.booking.service_label}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={dictionary.booking.service_placeholder} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {services.map(service => {
                             const { title } = getServiceInfo(service.id, dictionary);
                             return (
                                <SelectItem key={service.id} value={service.id}>
                                    {title}
                                </SelectItem>
                             )
                          })}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="contactMethod"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                        <FormLabel>{dictionary.booking.contact_method_label}</FormLabel>
                        <FormControl>
                            <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                            >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                <RadioGroupItem value="email" />
                                </FormControl>
                                <FormLabel className="font-normal">Email</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                <RadioGroupItem value="whatsapp" />
                                </FormControl>
                                <FormLabel className="font-normal">WhatsApp</FormLabel>
                            </FormItem>
                            </RadioGroup>
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit" className="w-full" disabled={!selectedDate || !selectedTime || isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {dictionary.booking.submit_button}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
