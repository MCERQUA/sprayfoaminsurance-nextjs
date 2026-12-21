import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTABar from '@/components/CTABar';
import GlassCard from '@/components/GlassCard';
import ServiceCard from '@/components/ServiceCard';
import { Shield, Truck, Wrench } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Garage Keepers — Customer Vehicles in Your Care',
  description:
    "Garage Keepers covers a customer's vehicles or equipment while they are in your care, custody or control — for contractors who run a shop or garage and may hold customer vehicles or equipment. Get a free quote.",
  alternates: { canonical: 'https://sprayfoaminsurance.com/services/garage-keepers' },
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
      serviceType: 'Garage Keepers',
    },
  ],
};

export default function GarageKeepersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        title="Garage Keepers"
        subtitle="Covers a customer's vehicles or equipment while they are in your care, custody or control."
        ctaText="Get a Quote"
        ctaHref="/quote"
        badge="Garage Keepers"
      />

      <section className="bg-surface py-12 border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <ServiceCard
              icon={Wrench}
              title="Garage Liability"
              description="Liability coverage for a garage or repair shop operation — the shop's own liability for its business."
              href="/services/garage-liability"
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
            Coverage for Customer Vehicles in Your Care, Custody or Control
          </h2>
          <p className="text-muted font-label leading-relaxed mb-8">
            Garage Keepers covers a customer&apos;s vehicles or equipment while they are in your care, custody
            or control. If you run a shop or garage and may hold customer vehicles or equipment — for example,
            a vehicle or piece of equipment left at your shop — this is the coverage for that exposure. It is
            an auto-repair-shop product rather than a spray foam contracting coverage.
          </p>
          <GlassCard className="p-6 border-l-4 border-primary">
            <h3 className="font-headline font-bold text-text mb-2">Who it is for</h3>
            <p className="text-muted font-label text-sm leading-relaxed">
              Garage Keepers is for a contractor who runs a shop or garage and takes in customer vehicles or
              equipment. If you also need liability coverage for the garage or repair operation itself, see
              Garage Liability Insurance — the shop&apos;s own liability for its garage or repair operation.
              The two are sold together and often confused.
            </p>
          </GlassCard>
        </div>
      </section>

      <CTABar />
    </>
  );
}
