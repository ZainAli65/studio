'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Clock, ArrowRight } from 'lucide-react';

const Logo = () => (
  <Link href="/" className="flex items-center gap-2" aria-label="TaskAway Home">
    <div className="flex items-center justify-center rounded-lg bg-primary p-2">
      <Clock className="h-6 w-6 text-primary-foreground" />
    </div>
    <span className="font-headline text-2xl font-bold text-gray-800 dark:text-white">
      Task<span className="text-primary">Away</span>
    </span>
  </Link>
);

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#tool', label: 'Tool' },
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
          className={`font-medium text-muted-foreground transition-colors hover:text-primary ${
            isMobile ? 'block py-2 text-lg' : ''
          }`}
        >
          {link.label}
        </Link>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          <NavLinkItems />
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild className="hidden md:flex">
            <Link href="#contact">
              Get Started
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
                <div className="mt-8 flex flex-col items-start gap-6">
                  <NavLinkItems isMobile />
                  <Button asChild size="lg" className="w-full">
                    <Link href="#contact" onClick={() => setIsOpen(false)}>
                      Get Started
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
