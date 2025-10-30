import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

type ContactSectionProps = {
  dictionary: {
    title: string;
    subtitle: string;
    address_title: string;
    address_details: string;
    phone_title: string;
    email_title: string;
    hours_title: string;
    hours_details: string;
  };
};

export default function ContactSection({ dictionary }: ContactSectionProps) {
  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline">{dictionary.title}</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">{dictionary.subtitle}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{dictionary.address_title}</h3>
                  <p className="text-muted-foreground">{dictionary.address_details}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{dictionary.phone_title}</h3>
                  <p className="text-muted-foreground">+244 9XX XXX XXX</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{dictionary.email_title}</h3>
                  <p className="text-muted-foreground">info@digihealth.co.ao</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{dictionary.hours_title}</h3>
                  <p className="text-muted-foreground">{dictionary.hours_details}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-80 w-full bg-muted rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Map Placeholder</p>
          </div>
        </div>
      </div>
    </section>
  );
}
