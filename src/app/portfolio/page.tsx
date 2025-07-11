import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio | BlueDove Technologies',
  description: 'Browse our portfolio of successful projects and see how we have helped clients with innovative tech solutions.',
};

const projects = [
  {
    title: 'InnovateX CRM Platform',
    description: 'A comprehensive Customer Relationship Management platform designed for growing businesses, featuring sales automation, analytics, and integrations.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'dashboard analytics',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'AWS'],
  },
  {
    title: 'ConnectSphere Social App',
    description: 'A mobile-first social networking application focused on connecting professionals in niche industries. Features real-time chat and event organization.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'mobile app social',
    techStack: ['React Native', 'Firebase', 'GraphQL', 'Express.js'],
  },
  {
    title: 'QuantumLeap Analytics Dashboard',
    description: 'An advanced data analytics and visualization tool for enterprise clients, providing deep insights into market trends and business performance.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'charts graphs',
    techStack: ['React', 'D3.js', 'Python (Flask)', 'MongoDB'],
  },
  {
    title: 'EcoRoute Logistics Optimizer',
    description: 'An IoT-powered logistics platform that optimizes delivery routes in real-time to reduce fuel consumption and environmental impact.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'map logistics',
    techStack: ['Vue.js', 'Java (Spring Boot)', 'MQTT', 'Google Maps API'],
  },
];

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="container py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">Our Portfolio</h1>
          <p className="mt-4 text-xl text-primary-foreground/80">
            A showcase of our passion, expertise, and successful collaborations.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card key={project.title} className="overflow-hidden flex flex-col">
                <CardHeader className="p-0 relative h-64 w-full">
                  <Image
                    src={project.image}
                    alt={project.title}
                    data-ai-hint={project.dataAiHint}
                    fill
                    className="object-cover"
                  />
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription className="mt-2">{project.description}</CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
