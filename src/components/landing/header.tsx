'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ArrowRight } from 'lucide-react';
import { Logo } from './logo';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#pricing', label: 'Plans' },
    { href: '#contact', label: 'Contact' },
  ];

  const NavLinkItems = ({ isMobile = false }) => (
    <>
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setIsOpen(false)}
          className={`rounded-lg px-4 py-2 font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary ${
            isMobile ? 'block w-full text-left text-lg' : ''
          }`}
        >
          {link.label}
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-20 items-center justify-between rounded-2xl border border-border/40 bg-background/95 px-8 shadow-lg backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
        <Logo />
        <nav className="hidden items-center gap-2 md:flex">
          <NavLinkItems />
        </nav>
        <div className="flex items-center gap-2">
           <Button variant="ghost" asChild className="hidden md:flex">
            <Link href="/login">
              Sign In
            </Link>
          </Button>
          <Button asChild className="hidden md:flex">
            <Link href="#contact">
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                 <div className="p-4">
                  <div className="mb-8">
                    <Logo />
                  </div>
                  <div className="flex flex-col items-start gap-y-2">
                    <NavLinkItems isMobile />
                    <div className="mt-6 w-full space-y-2">
                      <Button asChild size="lg" className="w-full">
                        <Link href="#contact" onClick={() => setIsOpen(false)}>
                          Get Started Free
                        </Link>
                      </Button>
                      <Button variant="outline" asChild size="lg" className="w-full">
                        <Link href="/login" onClick={() => setIsOpen(false)}>
                          Sign In
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
