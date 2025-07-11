import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BrainCircuit, Code, Lightbulb, Network, Smartphone, ClipboardList } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const services = [
  { icon: Lightbulb, title: 'Tech Solutions & Consulting', description: 'Innovative strategies to drive your business forward.' },
  { icon: Network, title: 'Networking & Infrastructure', description: 'Robust and scalable network foundations for your operations.' },
  { icon: Code, title: 'Software Engineering', description: 'Custom software tailored to your specific business needs.' },
  { icon: ClipboardList, title: 'Project Management', description: 'Efficient management to deliver your projects on time and budget.' },
  { icon: Smartphone, title: 'Web & Mobile App Development', description: 'Engaging applications for all platforms and devices.' },
  { icon: BrainCircuit, title: 'Smart Technologies & IoT', description: 'Integrating intelligence into your everyday processes.' },
];

const testimonials = [
  { name: 'John Doe', role: 'CEO, Innovate Inc.', avatar: 'JD', image: 'https://placehold.co/100x100.png', dataAiHint: 'man face', testimonial: 'BlueDove transformed our digital presence. Their team is knowledgeable, responsive, and truly a partner in our success.' },
  { name: 'Jane Smith', role: 'CTO, TechForward', avatar: 'JS', image: 'https://placehold.co/100x100.png', dataAiHint: 'woman face', testimonial: 'The best tech partner we have ever worked with. Their expertise in software engineering is unparalleled.' },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[80vh] min-h-[500px] w-full flex items-center justify-center text-white">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <Image
            src="https://placehold.co/1920x1080.png"
            alt="Digital Innovation"
            data-ai-hint="digital innovation tech grids"
            fill
            className="object-cover"
            priority
          />
          <div className="relative z-20 text-center p-4">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-md">
              BlueDove Technologies
            </h1>
            <p className="mt-4 text-lg md:text-2xl text-gray-200 drop-shadow-md">
              We Tech Ideas.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/services">Explore Services</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact#quote">Get a Quote</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Core Services Section */}
        <section id="services" className="py-16 sm:py-24 bg-secondary">
          <div className="container">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Core Services</h2>
              <p className="mt-4 text-lg text-muted-foreground">Delivering excellence in every line of code and every byte of data.</p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card key={service.title} className="flex flex-col text-center items-center">
                  <CardHeader>
                    <div className="bg-primary text-primary-foreground p-4 rounded-full inline-flex">
                      <service.icon className="h-8 w-8" />
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardTitle className="mb-2">{service.title}</CardTitle>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
             <div className="text-center mt-12">
               <Button asChild variant="link" className="text-lg">
                 <Link href="/services">View All Services <ArrowRight className="ml-2 h-4 w-4" /></Link>
               </Button>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 sm:py-24">
          <div className="container">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What Our Clients Say</h2>
              <p className="mt-4 text-lg text-muted-foreground">We are trusted by leading brands and startups.</p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name}>
                  <CardContent className="pt-6">
                    <blockquote className="text-lg text-foreground italic">"{testimonial.testimonial}"</blockquote>
                  </CardContent>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} />
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-base">{testimonial.name}</CardTitle>
                        <CardDescription>{testimonial.role}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Teaser */}
        <section className="bg-primary text-primary-foreground py-16 sm:py-24">
          <div className="container text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to build your next idea?</h2>
            <p className="mt-4 text-lg text-primary-foreground/80">Let's talk about how BlueDove can help you achieve your goals.</p>
            <div className="mt-8">
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
