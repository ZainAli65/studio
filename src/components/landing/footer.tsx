import Link from 'next/link';
import { Twitter, Github, Linkedin } from 'lucide-react';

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


export function Footer() {
  const socialLinks = [
    { name: 'Twitter', icon: <Twitter className="h-6 w-6" />, href: '#' },
    { name: 'GitHub', icon: <Github className="h-6 w-6" />, href: '#' },
    { name: 'LinkedIn', icon: <Linkedin className="h-6 w-6" />, href: '#' },
  ];

  const footerNav = [
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '#features' },
        { name: 'Pricing', href: '#pricing' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <Logo />
            <p className="text-base text-muted-foreground">
              The smart way to manage your tasks.
            </p>
            <div className="flex space-x-6">
              {socialLinks.map((item) => (
                <a key={item.name} href={item.href} className="text-muted-foreground hover:text-primary">
                  <span className="sr-only">{item.name}</span>
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="font-headline text-sm font-semibold tracking-wider text-gray-500 uppercase">
                  {footerNav[0].title}
                </h3>
                <ul className="mt-4 space-y-4">
                  {footerNav[0].links.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="text-base text-muted-foreground hover:text-primary">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="font-headline text-sm font-semibold tracking-wider text-gray-500 uppercase">
                  {footerNav[1].title}
                </h3>
                <ul className="mt-4 space-y-4">
                  {footerNav[1].links.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} className="text-base text-muted-foreground hover:text-primary">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div>
                <h3 className="font-headline text-sm font-semibold tracking-wider text-gray-500 uppercase">
                  {footerNav[2].title}
                </h3>
                <ul className="mt-4 space-y-4">
                  {footerNav[2].links.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} className="text-base text-muted-foreground hover:text-primary">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-base text-muted-foreground xl:text-center">
            &copy; {new Date().getFullYear()} TaskAway, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
