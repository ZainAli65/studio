import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function Contact() {
  return (
    <section id="contact" className="bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 shadow-xl sm:px-12 sm:py-20">
          <div aria-hidden="true" className="absolute inset-0 -mt-72 sm:-mt-32 md:mt-0">
            <svg
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid slice"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 1463 360"
            >
              <path
                className="text-primary/50 text-opacity-20"
                fill="currentColor"
                d="M-82.673 72l1761.849 472.086-134.327 501.315-1761.85-472.086z"
              />
              <path
                className="text-primary/70 text-opacity-20"
                fill="currentColor"
                d="M-217.088 544.086L1544.761 72l134.327 501.316-1761.849 472.086z"
              />
            </svg>
          </div>
          <div className="relative">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to take control?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                Join thousands of productive teams and individuals. Start for free, no credit card required.
              </p>
            </div>
            <div className="mt-8 flex justify-center">
              <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-gray-100 hover:text-primary" asChild>
                <Link href="#pricing">
                  Get Started Now <ArrowRight className="ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
