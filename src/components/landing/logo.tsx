import Link from 'next/link';
import Image from 'next/image';

export const Logo = () => (
  <Link href="/" className="flex items-center gap-2" aria-label="TaskAway Home">
    <Image
      src="/assets/logo.svg"
      alt="TaskAway Logo"
      width={186}
      height={40}
      priority
    />
  </Link>
);
