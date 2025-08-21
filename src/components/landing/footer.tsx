import Link from 'next/link';
import { Twitter, Github, Linkedin } from 'lucide-react';

const Logo = () => (
  <div className="flex items-center gap-2">
    <span className="font-headline text-2xl font-bold text-gray-800 dark:text-white">
      Task<span className="text-primary">Away</span>
    </span>
  </div>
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
        { name: 'AI Tool', href: '#tool' },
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
