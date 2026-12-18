import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Thank you | Compliance360',
  robots: { index: false, follow: false },
};

export default function Compliance360ThanksPage() {
  return (
    <>
      <PageHero title="Thank you" />
      <section className="bg-background py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-text mb-4">We received your documents</h2>
          <p className="font-label text-muted leading-relaxed mb-6">
            Thank you. We will review your certificate and policy and follow up by email.
          </p>
          <Link href="/compliance360/" className="secondary-btn inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold font-label text-sm">
            Back to Compliance360
          </Link>
        </div>
      </section>
    </>
  );
}
