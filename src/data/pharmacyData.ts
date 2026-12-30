import heroPharmacyImg from '../assets/images/hero_pharmacy_interior_1798617685712.jpg';
import dispensaryCounterImg from '../assets/images/about_dispensary_counter_1798617686010.jpg';
import pharmacistPortraitImg from '../assets/images/pharmacist_portrait_1798617688532.jpg';
import wellnessCareImg from '../assets/images/category_wellness_care_1798617686687.jpg';
import medicalDevicesImg from '../assets/images/category_medical_devices_1798617687011.jpg';
import type {
  CategoryMeta,
  LicenceRecord,
  PharmacistInfo,
  PharmacyProfile,
} from '../types/pharmacy';

export const PHARMACY_MEDIA = {
  heroInterior: heroPharmacyImg,
  dispensaryCounter: dispensaryCounterImg,
  pharmacistPortrait: pharmacistPortraitImg,
  wellnessCare: wellnessCareImg,
  medicalDevices: medicalDevicesImg,
};

export const PHARMACY_PROFILE: PharmacyProfile = {
  name: 'Aarogya Pharmacy',
  tagline: 'Your Health, Our Priority.',
  demoNotice:
    'Client demonstration website. All addresses, product entries, sample prices, pharmacist credentials, and licence fields shown here are fictional placeholders.',
  establishedYearLabel: 'Community Retail Pharmacy · Uttar Pradesh (Demo)',
  shortIntro:
    'Aarogya Pharmacy presents a structured, transparent digital storefront for retail pharmacies in Uttar Pradesh—helping patients browse medicine categories, verify regulatory details, and reach the dispensing counter directly.',
  fullStory: [
    'This demonstration illustrates how an independent retail pharmacy in Uttar Pradesh can build a clear, trustworthy online presence without relying on online checkout portals or unverified claims.',
    'The layout prioritises straightforward medicine lookup, visible prescription requirements, structured display of pharmacist registration and drug licence details, and easy in-person or WhatsApp enquiry channels.',
    'Once approved by a pharmacy client, every placeholder field—storefront photography, operating hours, catalogue entries, pharmacist credentials, licence numbers, and contact details—is replaced with verified business records before going live.',
  ],
  address: {
    line1: 'Shop No. 00, Sample Commercial Complex',
    line2: 'Placeholder Station Road, Near Civil Area',
    cityState: 'Sample City, Uttar Pradesh',
    pinCode: '200000 (Placeholder)',
  },
  contact: {
    phoneDisplay: '+91 00000 00000 (Placeholder)',
    phoneHref: 'tel:+910000000000',
    email: 'demo-contact@example-pharmacy.in',
    whatsappNumberRaw: '910000000000',
    whatsappDisplay: '+91 00000 00000 (Replaceable Demo Number)',
    whatsappPrefillMessage:
      'Hello Aarogya Pharmacy (Demo), I would like to enquire about availability at the counter.',
  },
  openingHours: [
    { days: 'Monday – Saturday', hours: '08:30 AM – 09:30 PM' },
    { days: 'Sunday', hours: '10:00 AM – 06:00 PM' },
    { days: 'Public Holidays', hours: 'Reduced hours · Confirm before visiting', note: 'Sample schedule' },
  ],
  services: [
    {
      number: '01',
      title: 'Prescription Dispensing Desk',
      description:
        'Organised counter handling for valid doctor prescriptions, clearly separating Schedule H and prescription-only items from general wellness products.',
    },
    {
      number: '02',
      title: 'Cold-Chain & Storage Awareness',
      description:
        'Dedicated temperature-controlled storage standards highlighted clearly for insulin, ophthalmic drops, and heat-sensitive formulations.',
    },
    {
      number: '03',
      title: 'Catalogue & Availability Enquiry',
      description:
        'Patients can look up medicine names or generic salts online and enquire directly with the store counter via phone or WhatsApp before visiting.',
    },
    {
      number: '04',
      title: 'Home Health Devices & First Aid',
      description:
        'Practical everyday essentials including digital thermometers, blood pressure monitors, sterile dressings, and daily hygiene supplies.',
    },
  ],
  values: [
    {
      title: 'Transparent Information',
      description:
        'Clear distinction between over-the-counter essentials and prescription-only medicines, with no speculative medical advice.',
    },
    {
      title: 'Regulatory Readiness',
      description:
        'Dedicated, easy-to-locate sections for registered pharmacist details and retail drug licence disclosures required under Indian pharmacy standards.',
    },
    {
      title: 'Accessible Local Care',
      description:
        'Built for clarity on mobile phones and desktop screens alike so families in the neighbourhood can quickly check store timings and directions.',
    },
    {
      title: 'Disciplined Record Keeping',
      description:
        'A structured inventory overview demonstrates how pharmacy owners can maintain clear stock status labels and update catalogue records smoothly.',
    },
  ],
};

export const PHARMACIST_INFO: PharmacistInfo = {
  name: 'Mr. [Pharmacist Full Name — Demo Placeholder]',
  designation: 'Registered Pharmacist & Person-in-Charge (Sample Entry)',
  registrationNumber: 'UP-SPC-DEMO-000000 (Placeholder — Not a Real Registration)',
  qualification: 'D.Pharm / B.Pharm (Replace with Verified Qualification)',
  experienceNote: 'XX Years Community Dispensing Experience (Placeholder)',
  languages: 'Hindi, English',
  consultationHours: 'Mon – Sat · 09:30 AM – 07:30 PM (Sample Hours)',
  portraitUrl: pharmacistPortraitImg,
  bio: 'This profile block demonstrates how verified pharmacist credentials are displayed on the live website. In production, the client supplies the pharmacist photograph, full name as registered with the Uttar Pradesh State Pharmacy Council, official registration number, and verified academic qualification.',
};

export const LICENCE_RECORDS: LicenceRecord[] = [
  {
    id: 'lic-20',
    licenceType: 'Retail Drug Licence — Form 20 (Non-Biological)',
    licenceNumber: 'DEMO-UP-20-000000 (Placeholder)',
    licenceHolder: 'Aarogya Pharmacy [Proprietor / Entity Name Placeholder]',
    registeredPremises:
      'Shop No. 00, Sample Commercial Complex, Placeholder Station Road, Sample City, Uttar Pradesh — 200000',
    validityPeriod: 'DD/MM/YYYY – DD/MM/YYYY (Placeholder)',
    issuingAuthorityLabel: 'State Licensing Authority (Drugs), Uttar Pradesh — Placeholder Field',
  },
  {
    id: 'lic-21',
    licenceType: 'Retail Drug Licence — Form 21 (Biological / Special Storage)',
    licenceNumber: 'DEMO-UP-21-000000 (Placeholder)',
    licenceHolder: 'Aarogya Pharmacy [Proprietor / Entity Name Placeholder]',
    registeredPremises:
      'Shop No. 00, Sample Commercial Complex, Placeholder Station Road, Sample City, Uttar Pradesh — 200000',
    validityPeriod: 'DD/MM/YYYY – DD/MM/YYYY (Placeholder)',
    issuingAuthorityLabel: 'State Licensing Authority (Drugs), Uttar Pradesh — Placeholder Field',
  },
  {
    id: 'lic-gst',
    licenceType: 'Business Tax / GST Registration Display',
    licenceNumber: '09DEMO0000A1Z0 (Placeholder — Not Valid)',
    licenceHolder: 'Aarogya Pharmacy [Legal Business Name Placeholder]',
    registeredPremises:
      'Shop No. 00, Sample Commercial Complex, Placeholder Station Road, Sample City, Uttar Pradesh — 200000',
    validityPeriod: 'Active status shown after client verification',
    issuingAuthorityLabel: 'Applicable Tax Authority — Replace Before Launch',
  },
];

export const MEDICINE_CATEGORIES: CategoryMeta[] = [
  {
    name: 'Pain & Fever Relief',
    shortLabel: 'Pain & Fever',
    summary: 'Sample analgesic and antipyretic tablets, syrups, and topical balms.',
  },
  {
    name: 'Digestive Care',
    shortLabel: 'Digestive Care',
    summary: 'Sample antacids, oral rehydration salts, and digestive support items.',
  },
  {
    name: 'Allergy & Respiratory',
    shortLabel: 'Allergy & Cold',
    summary: 'Sample nasal care, lozenges, and seasonal respiratory entries.',
  },
  {
    name: 'Vitamins & Supplements',
    shortLabel: 'Vitamins',
    summary: 'Sample daily nutritional supplements and mineral formulations.',
    image: wellnessCareImg,
  },
  {
    name: 'Skin & First Aid',
    shortLabel: 'First Aid',
    summary: 'Sample antiseptic solutions, sterile gauze, bandages, and creams.',
  },
  {
    name: 'Chronic Care (Rx)',
    shortLabel: 'Chronic (Rx)',
    summary: 'Sample prescription-only listings requiring a valid doctor prescription.',
  },
  {
    name: 'Medical Devices',
    shortLabel: 'Devices',
    summary: 'Sample home monitoring equipment, thermometers, and BP monitors.',
    image: medicalDevicesImg,
  },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? PHARMACY_PROFILE.contact.whatsappPrefillMessage;
  return `https://wa.me/${PHARMACY_PROFILE.contact.whatsappNumberRaw}?text=${encodeURIComponent(message)}`;
}
