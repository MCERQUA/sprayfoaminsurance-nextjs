'use client';

import { useState } from 'react';

const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED = ['image/png', 'image/jpeg', 'image/webp'];
const ALLOWED_EXT = /\.(png|jpe?g|webp)$/i;
const MAX_INTRO = 300;

const inputCls = 'w-full rounded-lg border border-primary/20 bg-background px-4 py-3 font-label text-text';
const labelCls = 'block font-label font-semibold text-text mb-1';

export default function VendorSignupForm() {
  const [logoError, setLogoError] = useState('');
  const [intro, setIntro] = useState('');

  function checkLogo(input: HTMLInputElement): boolean {
    const file = input.files && input.files[0];
    if (!file) {
      setLogoError('');
      return true;
    }
    if (!ALLOWED.includes(file.type) || !ALLOWED_EXT.test(file.name)) {
      setLogoError('Please choose a PNG, JPG or WebP image.');
      return false;
    }
    if (file.size > MAX_BYTES) {
      setLogoError('That image is larger than 2 MB. Please choose a smaller file.');
      return false;
    }
    setLogoError('');
    return true;
  }

  return (
    <form
      name="vendor-signup"
      method="POST"
      action="/preferred-vendors/thank-you/"
      encType="multipart/form-data"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      className="space-y-5"
      onSubmit={(e) => {
        const logo = e.currentTarget.elements.namedItem('logo') as HTMLInputElement | null;
        if (logo && !checkLogo(logo)) {
          e.preventDefault();
          logo.focus();
        }
      }}
    >
      <input type="hidden" name="form-name" value="vendor-signup" />
      <p className="hidden">
        <label>Do not fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>
      <div>
        <label htmlFor="vs-company" className={labelCls}>Company name</label>
        <input id="vs-company" name="company" type="text" required autoComplete="organization" className={inputCls} />
      </div>
      <div>
        <label htmlFor="vs-category" className={labelCls}>Category</label>
        <select id="vs-category" name="category" required defaultValue="" className={inputCls}>
          <option value="" disabled>Select a category</option>
          <option value="Supplier">Supplier</option>
          <option value="Equipment Manufacturer">Equipment Manufacturer</option>
          <option value="Equipment Tech Support">Equipment Tech Support</option>
        </select>
      </div>
      <div>
        <label htmlFor="vs-logo" className={labelCls}>Logo (optional)</label>
        <input
          id="vs-logo"
          name="logo"
          type="file"
          accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
          onChange={(e) => {
            if (!checkLogo(e.currentTarget)) e.currentTarget.value = '';
          }}
          aria-describedby="vs-logo-help"
          className="block w-full max-w-full font-label text-sm text-muted"
        />
        <p id="vs-logo-help" className="font-label text-muted text-xs mt-1">PNG, JPG or WebP, up to 2 MB.</p>
        {logoError && <p role="alert" className="font-label text-sm text-red-600 mt-1">{logoError}</p>}
      </div>
      <div>
        <label htmlFor="vs-website" className={labelCls}>Website link</label>
        <input id="vs-website" name="website" type="url" required placeholder="https://" autoComplete="url" className={inputCls} />
      </div>
      <div>
        <label htmlFor="vs-contact" className={labelCls}>Contact name</label>
        <input id="vs-contact" name="name" type="text" required autoComplete="name" className={inputCls} />
      </div>
      <div>
        <label htmlFor="vs-email" className={labelCls}>Contact email</label>
        <input id="vs-email" name="email" type="email" required autoComplete="email" className={inputCls} />
      </div>
      <div>
        <label htmlFor="vs-phone" className={labelCls}>Phone (optional)</label>
        <input id="vs-phone" name="phone" type="tel" autoComplete="tel" className={inputCls} />
      </div>
      <div>
        <label htmlFor="vs-intro" className={labelCls}>Brief introduction</label>
        <textarea
          id="vs-intro"
          name="introduction"
          rows={4}
          maxLength={MAX_INTRO}
          value={intro}
          onChange={(e) => setIntro(e.target.value)}
          className={inputCls}
        />
        <p className="font-label text-muted text-xs mt-1">{intro.length}/{MAX_INTRO} characters</p>
      </div>
      <p className="font-label text-muted text-sm">Submissions are reviewed before listing.</p>
      <button type="submit" className="primary-btn inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-semibold font-label text-sm w-full sm:w-auto">
        Submit for review
      </button>
    </form>
  );
}
