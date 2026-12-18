// Preferred Vendors: the ONLY place vendor entries live. The page at
// /preferred-vendors/ renders entirely from this file.
//
// To ADD a vendor: copy one object into VENDORS, set name, url (full https
// address), category ('suppliers' | 'manufacturers' | 'support') and a short,
// neutral description of what the company makes or does (no endorsement claims,
// pricing or ratings). To REMOVE a vendor: delete its object. Order within a
// section follows the order here. Check the link loads before adding it.

export type VendorCategory = 'suppliers' | 'manufacturers' | 'support';

export interface Vendor {
  name: string;
  url: string;
  category: VendorCategory;
  description: string;
}

export const VENDOR_SECTIONS: { id: VendorCategory; title: string; intro: string }[] = [
  { id: 'suppliers', title: 'Suppliers', intro: 'Spray foam chemical and material manufacturers and suppliers.' },
  { id: 'manufacturers', title: 'Equipment Manufacturers', intro: 'Rigs, proportioners, pumps and spray guns.' },
  { id: 'support', title: 'Equipment Tech Support', intro: 'Service, repair, parts and technical support.' },
];

// NOTE: the page is intentionally NOT linked in the nav, footer or sitemap yet.
// Add the nav link (components/Nav.tsx mainNav), footer link and sitemap entry
// once vendors exist here.
export const VENDORS: Vendor[] = [
  // Example (commented out so it never renders):
  // { name: 'Example Vendor Co', url: 'https://example.com/', category: 'suppliers', description: 'One neutral line about what the company makes or does.' },
];
