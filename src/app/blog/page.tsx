import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog & Insights | BlueDove Technologies',
  description: 'Read the latest from the BlueDove team, including tech trends, tutorials, company news, and insights.',
};

const blogPosts = [
  {
    title: 'The Future of AI in Business',
    date: 'October 26, 2023',
    category: 'AI & ML',
    description: 'Explore how artificial intelligence is reshaping industries and what it means for your business.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'artificial intelligence robot',
    slug: '#',
  },
  {
    title: 'Scalable Infrastructure on AWS',
    date: 'October 20, 2023',
    category: 'Cloud',
    description: 'A deep dive into building a robust and scalable infrastructure using Amazon Web Services.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'cloud computing',
    slug: '#',
  },
  {
    title: 'Top 5 Trends in Web Development for 2024',
    date: 'October 15, 2023',
    category: 'Web Dev',
    description: 'Stay ahead of the curve with these upcoming trends in the world of web development.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'code screen',
    slug: '#',
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="container py-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">Blog & Insights</h1>
          <p className="mt-4 text-xl text-primary-foreground/80">
            Sharing our knowledge and passion for technology.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="overflow-hidden flex flex-col">
                <Link href={post.slug} className="block relative h-48 w-full">
                  <Image
                    src={post.image}
                    alt={post.title}
                    data-ai-hint={post.dataAiHint}
                    fill
                    className="object-cover"
                  />
                </Link>
                <CardContent className="p-6 flex-grow">
                  <Badge variant="default" className="mb-2">{post.category}</Badge>
                  <CardTitle className="text-xl">
                    <Link href={post.slug}>{post.title}</Link>
                  </CardTitle>
                  <CardDescription className="mt-2 text-sm">{post.date}</CardDescription>
                  <p className="mt-4 text-muted-foreground">{post.description}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Link href={post.slug} className="flex items-center text-primary font-semibold">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
