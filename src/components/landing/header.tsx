'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, ArrowRight } from 'lucide-react';

const Logo = () => (
  <Link href="/" className="flex items-center gap-2" aria-label="TaskAway Home">
    <svg
      width="160"
      height="36"
      viewBox="0 0 160 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-primary"
    >
      <path
        d="M10.83 28.5V7.5H4.11V2.16H23.55V7.5H16.83V28.5H10.83ZM39.691 28.86C36.031 28.86 33.019 27.75 30.655 25.53C28.291 23.31 27.109 20.43 27.109 16.89C27.109 13.35 28.291 10.47 30.655 8.25C33.019 6.03 36.031 4.92 39.691 4.92C43.351 4.92 46.363 6.03 48.727 8.25C51.091 10.47 52.273 13.35 52.273 16.89C52.273 20.43 51.091 23.31 48.727 25.53C46.363 27.75 43.351 28.86 39.691 28.86ZM39.691 23.52C41.731 23.52 43.363 22.83 44.587 21.45C45.811 20.07 46.423 18.27 46.423 16.05C46.423 13.83 45.811 12.03 44.587 10.65C43.363 9.27 41.731 8.58 39.691 8.58C37.651 8.58 36.019 9.27 34.795 10.65C33.571 12.03 32.959 13.83 32.959 16.05C32.959 18.27 33.571 20.07 34.795 21.45C36.019 22.83 37.651 23.52 39.691 23.52Z"
        fill="currentColor"
        className="fill-current text-primary"
      />
      <path
        d="M48.5 11.5L59 11.5L59 14.5L48.5 14.5L48.5 11.5Z"
        fill="currentColor"
        className="fill-current text-primary"
      />
      <path d="M54 9L59 13L54 17L54 9Z" fill="currentColor" className="fill-current text-primary" />
      <text x="65" y="26" fontFamily="inherit" fontSize="24" fontWeight="bold" fill="black" className="dark:fill-white">
        Away
      </text>
      <circle cx="120" cy="20" r="6" stroke="currentColor" strokeWidth="1" fill="none" className="stroke-current text-primary" />
      <path d="M120 17V20H123" stroke="currentColor" strokeWidth="1" fill="none" className="stroke-current text-primary" />
      <path
        d="M135 18L140 23L150 13"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-current text-primary"
      />
    </svg>
  </Link>
);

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
