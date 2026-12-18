import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';

const BASE_URL = 'https://sprayfoaminsurance.com';
const PAGE_URL = `${BASE_URL}/compliance360/`;
const DESCRIPTION =
  'Compliance360 for spray foam contractors: email a contractor’s COI and policy to have the insurance checked in two stages, a certificate of insurance check and a full policy review for exclusions. Open to any contractor, whether or not insured through us.';

export const metadata: Metadata = {
  title: 'Compliance360: Contractor Insurance Check',
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: 'Compliance360 for Spray Foam Contractors',
  description: DESCRIPTION,
  isPartOf: { '@id': `${BASE_URL}/#website` },
};

const coiChecks = [
  'Which policies the certificate shows, such as general liability, workers’ compensation, commercial auto and umbrella or excess',
  'Whether each limit meets the minimums in your contract',
  'Whether each policy is still in force, by expiration date',
  'Whether the endorsements you require are shown: additional insured, primary and non-contributory, waiver of subrogation, notice of cancellation',
];

const policyChecks = [
  'The actual policy wording and endorsements, not only the certificate',
  'Exclusions that could leave a spray foam job uncovered',
  'Whether the endorsements listed on the certificate are really attached to the policy',
];

const ready = [
  'The contractor’s name',
  'The certificate of insurance (a PDF or a clear photo)',
  'Your contract’s insurance requirements, if you have them',
  'For Stage 2, the policy and endorsements, if you can get them',
];

export default function Compliance360Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero title="Compliance360" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Compliance360' }]} />
      </div>

      <section className="bg-background py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="label-text">CONTRACTOR INSURANCE CHECK</span>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-text mt-3 mb-6">
            Check a contractor&rsquo;s insurance before the job starts
          </h2>
          <p className="font-label text-muted leading-relaxed mb-4">
            A certificate of insurance is an information sheet. It does not change the policy. Before
            a spray foam contractor works on your project, check what their insurance shows and, when
            the job calls for it, what the policy actually says.
          </p>
          <p className="font-label text-muted leading-relaxed mb-6">
            This is open to any contractor, whether or not they are insured through us. Email us the certificate and the policy and we
            will take it from there. There is nothing to upload on this page.
          </p>
          <a
            href="mailto:josh@contractorschoiceagency.com?subject=Compliance360%20COI%20%2B%20policy%20review&body=Hi%2C%20I%27d%20like%20a%20Compliance360%20review.%20I%20have%20attached%20the%20certificate%20of%20insurance%20(COI)%20and%20the%20policy.%0A%0AContractor%20name%3A%20%0A"
            className="primary-btn inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold font-label text-sm"
          >
            <Mail className="w-4 h-4" /> Email your COI and policy
          </a>
          <p className="font-label text-muted text-sm mt-3 break-words">Send to: <span className="text-text font-semibold">josh@contractorschoiceagency.com</span></p>
        </div>
      </section>

      <section className="bg-surface border-y border-primary/10 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-text mb-6">
            Two stages of verification
          </h2>

          <div className="mb-8">
            <span className="label-text">STAGE 1</span>
            <h3 className="font-headline text-xl font-bold text-text mt-2 mb-3">Certificate of insurance check</h3>
            <p className="font-label text-muted mb-3">We look at the certificate only, and check:</p>
            <ul className="list-disc pl-5 space-y-2 font-label text-muted">
              {coiChecks.map((t) => (<li key={t}>{t}</li>))}
            </ul>
          </div>

          <div>
            <span className="label-text">STAGE 2</span>
            <h3 className="font-headline text-xl font-bold text-text mt-2 mb-3">Full policy review for exclusions</h3>
            <p className="font-label text-muted mb-3">
              A deeper review of the policy itself. Stage 2 builds on Stage 1. It covers:
            </p>
            <ul className="list-disc pl-5 space-y-2 font-label text-muted">
              {policyChecks.map((t) => (<li key={t}>{t}</li>))}
            </ul>
          </div>

          <p className="font-label text-muted text-sm mt-8">
            The exact scope of each stage may be refined. General information, not legal advice.
          </p>
        </div>
      </section>

      <section className="bg-background py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-text mb-4">Have this ready when you email</h2>
          <ul className="list-disc pl-5 space-y-2 font-label text-muted">
            {ready.map((t) => (<li key={t}>{t}</li>))}
          </ul>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
            href="mailto:josh@contractorschoiceagency.com?subject=Compliance360%20COI%20%2B%20policy%20review&body=Hi%2C%20I%27d%20like%20a%20Compliance360%20review.%20I%20have%20attached%20the%20certificate%20of%20insurance%20(COI)%20and%20the%20policy.%0A%0AContractor%20name%3A%20%0A"
            className="primary-btn inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold font-label text-sm"
          >
            <Mail className="w-4 h-4" /> Email your COI and policy
          </a>
            <span className="font-label text-muted text-sm sm:self-center break-words">josh@contractorschoiceagency.com</span>
            <Link href="/contact-us/" className="secondary-btn inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold font-label text-sm">
              Contact us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
