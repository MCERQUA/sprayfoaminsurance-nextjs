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

export const VENDORS: Vendor[] = [
  // Suppliers
  { name: 'Huntsman Building Solutions', url: 'https://huntsmanbuildingsolutions.com/', category: 'suppliers', description: 'Manufacturer of spray polyurethane foam insulation systems.' },
  { name: 'NCFI Polyurethanes', url: 'https://ncfi.com/', category: 'suppliers', description: 'Manufacturer of polyurethane foam systems for insulation and other uses.' },
  { name: 'SWD Urethane', url: 'https://swdurethane.com/', category: 'suppliers', description: 'Manufacturer of open-cell, closed-cell and roofing spray foam products.' },
  { name: 'Gaco', url: 'https://gaco.com/', category: 'suppliers', description: 'Provider of roof coating, waterproofing and insulation systems.' },
  { name: 'Carlisle PS', url: 'https://carlisleps.com/', category: 'suppliers', description: 'Polyurethane systems manufacturer.' },
  { name: 'FSI Polyurethanes', url: 'https://fsi.co/', category: 'suppliers', description: 'Polyurethane systems house offering custom foam systems.' },

  // Equipment manufacturers
  { name: 'Graco', url: 'https://www.graco.com/us/en.html', category: 'manufacturers', description: 'Manufacturer of fluid handling and spray equipment.' },
  { name: 'International Pump Manufacturing (IPM)', url: 'https://ipmpumps.com/', category: 'manufacturers', description: 'Manufacturer of polyurethane transfer pumps and systems.' },
  { name: 'SprayWorks Equipment Group', url: 'https://sprayworksequipment.com/', category: 'manufacturers', description: 'Spray foam rigs, proportioners, spray guns, hoses and related equipment.' },

  // Equipment tech support
  { name: 'Graco Support', url: 'https://www.graco.com/us/en/support.html', category: 'support', description: 'Customer and technical product support from the equipment manufacturer.' },
  { name: 'SprayWorks Equipment Services', url: 'https://sprayworksequipment.com/services/', category: 'support', description: 'Equipment repair, consultation and training services.' },
  { name: 'Spray Foam Distributors of New England', url: 'https://www.sprayfoamsupply.com/', category: 'support', description: 'Spray foam material, equipment, parts, service and support.' },
  { name: 'Spray Foam Parts', url: 'https://sprayfoamparts.com/', category: 'support', description: 'Parts and equipment for spray foam and polyurea work.' },
];
