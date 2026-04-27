import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Navigation } from './components/Navigation';
import { Statistics } from './components/Statistics';
import { CaseStudies } from './components/CaseStudies';
import { Integrations } from './components/Integrations';
import { Pricing } from './components/Pricing';
import { TrustBadges } from './components/TrustBadges';
import { CTASection } from './components/CTASection';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <Statistics />
      <Features />
      <HowItWorks />
      <CaseStudies />
      <Integrations />
      <Pricing />
      <Testimonials />
      <TrustBadges />
      <CTASection />
      <FAQ />
      <Footer />
    </div>
  );
}