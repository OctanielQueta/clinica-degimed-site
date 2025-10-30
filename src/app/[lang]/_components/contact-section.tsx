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
          <div className="h-80 w-full rounded-lg overflow-hidden shadow-lg">
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.593739815024!2d13.23293807501708!3d-8.824558291244015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f3a8302517cf%3A0x27f5835be2b1c676!2sAv.%20Comandante%20Val%C3%B3dia%2C%20Luanda%2C%20Angola!5e0!3m2!1sen!2sus!4v1721920042456!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps view of DigiHealth Clinic location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
