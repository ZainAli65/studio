import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:py-32 lg:px-8">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="block">Manage Your Tasks,</span>
          <span className="block text-primary">Not Your Time</span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground sm:max-w-3xl md:text-xl">
          TaskAway streamlines your workflow with AI-powered credit allocation,
          customizable dashboards, and seamless collaboration. Focus on what
          matters.
        </p>
        <div className="mx-auto mt-10 max-w-sm sm:flex sm:max-w-none sm:justify-center">
          <div className="space-y-4 sm:mx-auto sm:inline-grid sm:grid-cols-2 sm:gap-5 sm:space-y-0">
            <Button size="lg" asChild>
              <Link href="#tool">
                Try The AI Tool
                <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#features">
                <PlayCircle className="mr-2" />
                Learn More
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
