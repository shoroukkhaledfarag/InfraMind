export interface BrandContact {
  email?: string;
  phone?: string;
  address: string;
  city: string;
  country: string;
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
