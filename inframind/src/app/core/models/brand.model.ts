export interface BrandContact {
  email?: string;
  phone?: string;
  /** Translation key for the office address, so each language shows its own version */
  addressKey: string;
  /** Optional Google Maps link to the office */
  mapUrl?: string;
  /** Optional address searched on Google Maps for the embedded office map */
  mapQuery?: string;
}

export interface BrandSocial {
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
}

export interface BrandLogos {
  /** Icon-only mark (logo.png) */
  mark: string;
  /** Full logo with company name (logo_company_name.png) */
  full: string;
}

export interface BrandConfig {
  id: string;
  companyName: string;
  taglineKey: string;
  logo: BrandLogos;
  favicon: string;
  contact: BrandContact;
  social: BrandSocial;
  website: string;
}
