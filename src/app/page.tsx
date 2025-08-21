import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { CreditEstimatorSection } from '@/components/landing/credit-estimator-section';
import { Pricing } from '@/components/landing/pricing';
import { Contact } from '@/components/landing/contact';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <CreditEstimatorSection />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
