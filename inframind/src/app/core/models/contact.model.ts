export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  /** Solution the visitor is interested in */
  interest?: string;
  subject?: string;
  /** contact, demo or partner */
  type?: string;
  /** Partner enquiries: region / countries covered */
  region?: string;
  /** Partner enquiries: main client base */
  clientBase?: string;
  message: string;
}

export interface ContactResult {
  success: boolean;
  messageKey: string;
}

export interface EmailJsConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export interface ApiContactConfig {
  endpoint: string;
}
