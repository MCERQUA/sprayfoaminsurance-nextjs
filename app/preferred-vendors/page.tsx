import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import { VENDORS, VENDOR_SECTIONS } from '@/lib/preferred-vendors';
import { OG_IMAGES } from '@/lib/seo';
import VendorSignupForm from '@/components/VendorSignupForm';

const BASE_URL = 'https://sprayfoaminsurance.com';
const PAGE_URL = `${BASE_URL}/preferred-vendors/`;
const DESCRIPTION =
  'Preferred Vendors: links to spray foam suppliers, equipment manufacturers and equipment tech support for spray foam contractors.';

export const metadata: Metadata = {
  title: 'Preferred Vendors',
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: 'Preferred Vendors', description: DESCRIPTION, type: 'website', images: OG_IMAGES },
};

export default function PreferredVendorsPage() {
  return (
    <>
      <PageHero title="Preferred Vendors" subtitle="Industry resources for spray foam contractors: suppliers, equipment manufacturers and equipment tech support." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Preferred Vendors' }]} />
      </div>

      {VENDOR_SECTIONS.map((section, i) => (
        <section
          key={section.id}
          id={section.id}
          className={`${i % 2 === 0 ? 'bg-background' : 'bg-surface border-y border-primary/10'} py-12`}
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-text mb-2">{section.title}</h2>
            <p className="font-label text-muted mb-6">{section.intro}</p>
            {VENDORS.filter((v) => v.category === section.id).length === 0 ? (
              <p className="font-label text-muted text-sm">Vendors for this section are being added.</p>
            ) : (
              <ul className="space-y-4">
                {VENDORS.filter((v) => v.category === section.id).map((v) => (
                  <li key={v.url} className="rounded-lg border border-primary/20 bg-background p-4">
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-headline font-semibold text-text hover:text-primary break-words"
                    >
                      {v.name}
                    </a>
                    <p className="font-label text-muted text-sm mt-1">{v.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      <section id="add-your-company" className="bg-surface border-y border-primary/10 py-12">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-text mb-3">Add your company</h2>
          <p className="font-label text-muted mb-6">
            Tell us about your company and add a logo, website link, email, phone number and a brief introduction. Submissions are reviewed before listing.
          </p>
          <VendorSignupForm />
        </div>
      </section>

      <section className="bg-background py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-label text-muted text-sm">
            Industry resource links only. Not an endorsement unless noted. Links open each company&rsquo;s own website.
          </p>
        </div>
      </section>
    </>
  );
}
