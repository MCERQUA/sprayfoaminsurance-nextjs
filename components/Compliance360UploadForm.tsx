'use client';

import { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';

// Netlify Forms "compliance360-upload" (registered in public/__forms.html, with both
// file inputs). Multipart POST; Netlify limits a submission to 8 MB total.
// No-JS fallback: the native POST lands on /compliance360/?submitted=1 (thank-you state).
const MAX_BYTES = 8 * 1024 * 1024;
const inputClass =
  'w-full bg-background border border-primary/20 rounded-lg px-4 py-2.5 text-text text-sm focus:outline-none focus:border-primary/50 placeholder:text-muted';
const labelClass = 'block text-sm font-label font-semibold text-text mb-1.5';

export default function Compliance360UploadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('submitted') === '1') setSubmitted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const body = new FormData(form);
    let total = 0;
    body.forEach((v) => {
      if (v instanceof File) total += v.size;
    });
    if (total > MAX_BYTES) {
      setError('The two files together are over the 8 MB limit. Please send smaller files.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      // Do not set Content-Type: the browser adds the multipart boundary.
      const res = await fetch('/__forms.html', { method: 'POST', body });
      if (!res.ok) throw new Error(`Submit failed: ${res.status}`);
      setSubmitted(true);
    } catch {
      setError('Something went wrong sending your files. Please try again, or email them instead.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div id="thanks" className="glass-card p-8 text-center" role="status">
        <CheckCircle className="w-10 h-10 text-primary mx-auto mb-3" />
        <h3 className="font-headline text-xl font-bold text-text mb-2">Thank you, we have your files</h3>
        <p className="font-label text-muted">We will review them and follow up by email.</p>
      </div>
    );
  }

  return (
    <form
      name="compliance360-upload"
      method="POST"
      action="/compliance360/?submitted=1"
      encType="multipart/form-data"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
    >
      <input type="hidden" name="form-name" value="compliance360-upload" />
      <input type="hidden" name="form_type" value="compliance360-upload" />
      <input type="hidden" name="source_site" value="sprayfoaminsurance" />
      <p className="hidden">
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="mb-4">
        <label className={labelClass} htmlFor="c360-name">Your name *</label>
        <input id="c360-name" name="name" type="text" required className={inputClass} />
      </div>
      <div className="mb-4">
        <label className={labelClass} htmlFor="c360-company">Company *</label>
        <input id="c360-company" name="company" type="text" required className={inputClass} />
      </div>
      <div className="mb-4">
        <label className={labelClass} htmlFor="c360-email">Email *</label>
        <input id="c360-email" name="email" type="email" required className={inputClass} />
      </div>
      <div className="mb-4">
        <label className={labelClass} htmlFor="c360-coi">Certificate of insurance (COI) *</label>
        <input id="c360-coi" name="coi_file" type="file" required accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className={inputClass} />
      </div>
      <div className="mb-4">
        <label className={labelClass} htmlFor="c360-policy">Policy and endorsements *</label>
        <input id="c360-policy" name="policy_file" type="file" required accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" className={inputClass} />
      </div>
      <p className="font-label text-muted text-sm mb-4">
        PDF, JPG or PNG. Maximum 8 MB for both files combined.
      </p>
      {error && <p className="font-label text-sm text-red-500 mb-4" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="primary-btn inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold font-label text-sm disabled:opacity-60"
      >
        {submitting ? 'Sending...' : 'Upload for review'}
      </button>
    </form>
  );
}
