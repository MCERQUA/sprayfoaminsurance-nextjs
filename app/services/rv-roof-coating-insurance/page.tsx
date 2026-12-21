import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTABar from '@/components/CTABar';
import GlassCard from '@/components/GlassCard';
import ServiceCard from '@/components/ServiceCard';
import { AlertTriangle, Shield, Truck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'RV Roof Coating Insurance — Spray-On Applicators',
  description:
    'RV Roof Coating Insurance is liability coverage for contractors who apply spray-on roof coatings to RVs and trailers — the spraying work itself. Get a free quote.',
  alternates: { canonical: 'https://sprayfoaminsurance.com/services/rv-roof-coating-insurance' },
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
      serviceType: 'RV Roof Coating Insurance',
    },
  ],
};

export default function RvRoofCoatingInsurancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        title="RV Roof Coating Insurance"
        subtitle="Liability coverage for contractors who apply spray-on roof coatings to RVs and trailers."
        ctaText="Get a Quote"
        ctaHref="/quote"
        badge="RV Roof Coating Insurance"
      />

      <section className="bg-surface py-12 border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
            <ServiceCard
              icon={AlertTriangle}
              title="Environmental Liability"
              description="Environmental liability insurance for spray contractors — pollution cleanup, off-gassing claims, overspray contamination and third-party bodily injury."
              href="/services/environmental-liability"
            />
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-text mb-6 text-center">
            Liability Coverage for RV Spray-On Roof Coating Applicators
          </h2>
          <p className="text-muted font-label leading-relaxed mb-8">
            Applying a spray-on roof coating to an RV or trailer uses the same spray equipment and skills as
            spray foam, and it carries its own liability exposure: overspray onto nearby vehicles and
            property, handling the coating chemicals, and the finished roof coating itself. RV Roof Coating
            Insurance is liability coverage for the applicator doing the work — the contractor spraying roof
            coatings onto RVs, campers and trailers.
          </p>
          <GlassCard className="p-6 border-l-4 border-primary">
            <h3 className="font-headline font-bold text-text mb-2">Who it is for</h3>
            <p className="text-muted font-label text-sm leading-relaxed">
              This coverage is for the contractor doing the spraying: an owner or crew that applies spray-on
              roof coatings to customer RVs and trailers. If you also spray truck bed liners, see Truck Bed
              Liner Insurance. If you run a garage or repair shop, ask about Garage Liability for the
              shop&apos;s own liability and Garage Keepers for vehicles in your care, custody or control.
            </p>
          </GlassCard>
        </div>
      </section>

      <CTABar />
    </>
  );
}
