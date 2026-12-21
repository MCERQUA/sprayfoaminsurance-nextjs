import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTABar from '@/components/CTABar';
import GlassCard from '@/components/GlassCard';
import ServiceCard from '@/components/ServiceCard';
import { Car, Shield, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Mechanic Insurance — Shop Liability',
  description:
    'Mechanic Insurance is liability coverage for a repair or mechanic operation — shop liability for contractors who also run a garage or repair shop. Get a free quote.',
  alternates: { canonical: 'https://sprayfoaminsurance.com/services/mechanic-insurance' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'InsuranceAgency',
      name: 'Spray Foam Insurance',
      url: 'https://sprayfoaminsurance.com',
      telephone: '844-967-5247',
      description: 'Specialized insurance for spray foam contractors',
      areaServed: 'US',
      serviceType: 'Mechanic Insurance',
    },
  ],
};

export default function MechanicInsurancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        title="Mechanic Insurance"
        subtitle="Liability coverage for a repair or mechanic operation — shop liability for contractors who also run a garage or repair shop."
        ctaText="Get a Quote"
        ctaHref="/quote"
        badge="Mechanic Insurance"
      />

      <section className="bg-surface py-12 border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <ServiceCard
              icon={Car}
              title="Garage Keepers"
              description="Covers a customer's vehicles or equipment while they are in your care, custody or control. For contractors who run a shop or garage and may hold customer vehicles or equipment."
              href="/services/garage-keepers"
            />
            <ServiceCard
              icon={Shield}
              title="General Liability"
              description="Discover the comprehensive coverage you need to safeguard your spray foam contracting business. Our General Liability insurance is designed to shield you from unforeseen risks and give you the confidence to build a brighter future."
              href="/services/general-liability-insurance"
            />
            <ServiceCard
              icon={Truck}
              title="Commercial Auto"
              description="Your business relies on wheels, and so do we. Our Commercial Auto Insurance ensures your vehicles stay on the road, so you can focus on what matters most—serving your clients. Explore how we can drive your success with tailored coverage."
              href="/services/commercial-auto"
            />
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-text mb-6 text-center">
            Liability Coverage for a Repair or Mechanic Operation
          </h2>
          <p className="text-muted font-label leading-relaxed mb-8">
            Mechanic Insurance is liability coverage for a repair or mechanic operation — shop liability.
            Some spray foam contractors also run a garage or repair shop, and Mechanic Insurance is written for
            that repair operation. It is an auto-repair-shop product rather than a spray foam contracting
            coverage.
          </p>
          <GlassCard className="p-6 border-l-4 border-primary">
            <h3 className="font-headline font-bold text-text mb-2">Who it is for</h3>
            <p className="text-muted font-label text-sm leading-relaxed">
              If you operate a shop or garage alongside your spray foam work, Mechanic Insurance provides
              liability coverage for that repair or mechanic operation. If customers leave vehicles or equipment
              at your shop, ask about Garage Keepers as well: it covers a customer&apos;s vehicles or equipment
              while they are in your care, custody or control.
            </p>
          </GlassCard>
        </div>
      </section>

      <CTABar />
    </>
  );
}
