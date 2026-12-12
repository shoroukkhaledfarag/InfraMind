import { BrandConfig } from '@core/models';

export const brandConfig: BrandConfig = {
  id: 'inframind',
  companyName: 'InfraMind Technologies',
  taglineKey: 'brand.tagline',
  logo: {
    mark: 'brands/inframind/assets/logo.png',
    full: 'brands/inframind/assets/logo_company_name.png',
  },
  favicon: 'brands/inframind/assets/favicon.ico',
  contact: {
    email: 'info@inframindtech.net',
    addressKey: 'brand.address',
    mapQuery: '7 Makram Ebeid Street, Nasr City, Cairo, Egypt',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=7+Makram+Ebeid+Street%2C+Nasr+City%2C+Cairo%2C+Egypt',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/inframindtech',
    twitter: '',
    facebook: '',
    instagram: '',
    youtube: '',
  },
  website: 'https://www.inframindtech.net',
};
