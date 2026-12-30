export type MedicineCategory =
  | 'Pain & Fever Relief'
  | 'Digestive Care'
  | 'Allergy & Respiratory'
  | 'Vitamins & Supplements'
  | 'Skin & First Aid'
  | 'Chronic Care (Rx)'
  | 'Medical Devices';

export type AvailabilityStatus = 'Available' | 'Out of Stock';

export interface Medicine {
  id: string;
  code: string;
  name: string;
  genericName: string;
  manufacturer: string;
  category: MedicineCategory;
  dosageForm: string;
  packSize: string;
  samplePriceInr: number;
  availability: AvailabilityStatus;
  prescriptionRequired: boolean;
  storageNote: string;
  description: string;
}

export interface CategoryMeta {
  name: MedicineCategory;
  shortLabel: string;
  summary: string;
  image?: string;
}

export interface OpeningHour {
  days: string;
  hours: string;
  note?: string;
}

export interface PharmacyProfile {
  name: string;
  tagline: string;
  demoNotice: string;
  establishedYearLabel: string;
  shortIntro: string;
  fullStory: string[];
  address: {
    line1: string;
    line2: string;
    cityState: string;
    pinCode: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    whatsappNumberRaw: string;
    whatsappDisplay: string;
    whatsappPrefillMessage: string;
  };
  openingHours: OpeningHour[];
  services: {
    number: string;
    title: string;
    description: string;
  }[];
  values: {
    title: string;
    description: string;
  }[];
}

export interface PharmacistInfo {
  name: string;
  designation: string;
  registrationNumber: string;
  qualification: string;
  experienceNote: string;
  languages: string;
  consultationHours: string;
  portraitUrl: string;
  bio: string;
}

export interface LicenceRecord {
  id: string;
  licenceType: string;
  licenceNumber: string;
  licenceHolder: string;
  registeredPremises: string;
  validityPeriod: string;
  issuingAuthorityLabel: string;
}

export type AppRoute =
  | '/'
  | '/medicines'
  | '/about'
  | '/compliance'
  | '/contact'
  | '/admin-preview';
