import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | BlueDove Technologies',
  description: 'Get in touch with BlueDove Technologies. We are here to help you with your tech needs. Reach out for a quote or consultation.',
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="container py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">Contact Us</h1>
          <p className="mt-4 text-xl text-primary-foreground/80">
            We're here to help. Let's build something amazing together.
          </p>
        </div>
      </section>

      <section id="quote" className="py-16 sm:py-24">
        <div className="container grid md:grid-cols-2 gap-16 items-start">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold">Get in Touch</h2>
              <p className="mt-2 text-muted-foreground">Find us at our office or drop us a line.</p>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-md flex-shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Our Office</h3>
                  <p className="text-muted-foreground">Behind Ikon Allah Plaza, Western By Pass Minna Niger State</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-md flex-shrink-0">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Email Us</h3>
                  <p className="text-muted-foreground">info@bluedove.tech</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-md flex-shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Call Us</h3>
                  <p className="text-muted-foreground">+234 810 978 7393</p>
                </div>
              </div>
            </div>
            <div className="mt-8">
                <Image
                    src="https://placehold.co/600x400.png"
                    data-ai-hint="city map"
                    alt="Company location on map"
                    width={600}
                    height={400}
                    className="rounded-lg shadow-md w-full"
                />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
