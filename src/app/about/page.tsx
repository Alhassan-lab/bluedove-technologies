import Image from 'next/image';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | BlueDove Technologies',
  description: 'Learn about BlueDove Technologies mission, vision, and the team dedicated to pioneering the future of technology.',
};

const teamMembers = [
  { name: 'Alex Johnson', role: 'CEO & Founder', image: 'https://placehold.co/128x128.png', dataAiHint: 'man portrait', fallback: 'AJ' },
  { name: 'Maria Garcia', role: 'CTO & Co-Founder', image: 'https://placehold.co/128x128.png', dataAiHint: 'woman portrait', fallback: 'MG' },
  { name: 'Sam Lee', role: 'Lead Software Engineer', image: 'https://placehold.co/128x128.png', dataAiHint: 'person portrait', fallback: 'SL' },
  { name: 'Chen Wang', role: 'Head of Infrastructure', image: 'https://placehold.co/128x128.png', dataAiHint: 'person portrait', fallback: 'CW' },
];

const valuePillars = [
  'Innovation at the Core',
  'Client-Centric Approach',
  'Uncompromising Quality',
  'Scalable Solutions',
  'Sustainable Technology',
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="container py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">About BlueDove</h1>
          <p className="mt-4 text-xl text-primary-foreground/80">
            Pioneering the future of technology, one solution at a time.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Vision & Mission</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              <strong>Vision:</strong> Empowering the future through smart, scalable, and sustainable tech solutions.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              <strong>Mission:</strong> To deliver cutting-edge technology, software, and infrastructure that drives success for businesses and individuals, fostering growth and innovation in a connected world.
            </p>
          </div>
          <div>
            <Image
              src="https://placehold.co/600x400.png"
              alt="Team working on a project"
              data-ai-hint="teamwork collaboration"
              width={600}
              height={400}
              className="rounded-lg shadow-md"
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 sm:py-24">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Why Choose BlueDove?</h2>
            <p className="mt-4 text-lg text-muted-foreground">Our commitment to excellence sets us apart.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {valuePillars.map((pillar) => (
              <Card key={pillar}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-primary" />
                    <span>{pillar}</span>
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Meet Our Team</h2>
            <p className="mt-4 text-lg text-muted-foreground">The architects of your digital success.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="text-center">
                <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-primary/10">
                  <AvatarImage src={member.image} data-ai-hint={member.dataAiHint} />
                  <AvatarFallback className="text-4xl">{member.fallback}</AvatarFallback>
                </Avatar>
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
