import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Thank you | Preferred Vendors',
  robots: { index: false, follow: false },
};

export default function VendorThankYouPage() {
  return (
    <>
      <PageHero title="Thank you" />
      <section className="bg-background py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-text mb-4">We received your submission</h2>
          <p className="font-label text-muted leading-relaxed mb-6">
            Thanks. Your submission will be reviewed before it is listed.
          </p>
          <Link href="/preferred-vendors/" className="secondary-btn inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold font-label text-sm">
            Back to Preferred Vendors
          </Link>
        </div>
      </section>
    </>
  );
}
