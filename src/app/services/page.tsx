import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Network, Code, ClipboardList, BookOpen, Smartphone, BrainCircuit } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | BlueDove Technologies',
  description: 'Explore the comprehensive tech solutions offered by BlueDove, including consulting, software engineering, IoT integration, and more.',
};

const servicesList = [
  { 
    icon: Lightbulb, 
    title: 'Tech Solutions & Consulting', 
    description: 'We provide expert tech consulting to help you navigate the complex digital landscape. Our solutions are designed to optimize your operations, drive innovation, and create a roadmap for future growth.' 
  },
  { 
    icon: Network, 
    title: 'Networking & Infrastructure', 
    description: 'Our team builds and manages robust, secure, and scalable IT infrastructures. From cloud solutions to on-premise networks, we ensure your digital backbone is strong and reliable.' 
  },
  { 
    icon: Code, 
    title: 'Software Engineering', 
    description: 'We specialize in creating custom software solutions that are tailored to your unique business challenges. Our agile development process ensures high-quality, efficient, and scalable applications.' 
  },
  { 
    icon: ClipboardList, 
    title: 'Project Management', 
    description: 'With a focus on clarity, efficiency, and communication, our project management services ensure your projects are delivered on time, within budget, and to the highest standards.' 
  },
  { 
    icon: BookOpen, 
    title: 'Tech Tutorials & Training', 
    description: 'Empower your team with our comprehensive tech training programs. We offer tutorials and workshops on the latest technologies and best practices to upskill your workforce.' 
  },
  { 
    icon: Smartphone, 
    title: 'Web & Mobile App Development', 
    description: 'From concept to launch, we develop engaging and user-friendly web and mobile applications. Our apps are built to perform seamlessly across all devices and platforms.' 
  },
  { 
    icon: BrainCircuit, 
    title: 'Smart Technologies & IoT Integration', 
    description: 'Step into the future with our IoT and smart technology solutions. We help you connect devices, gather data, and automate processes to build a smarter, more efficient business.' 
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="container py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">Our Services</h1>
          <p className="mt-4 text-xl text-primary-foreground/80">
            Comprehensive tech solutions to power your success.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service) => (
              <Card key={service.title} className="flex flex-col">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-md flex-shrink-0">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-muted-foreground flex-grow">{service.description}</p>
                  <Button variant="link" className="p-0 h-auto mt-4 self-start text-primary">Learn More</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
