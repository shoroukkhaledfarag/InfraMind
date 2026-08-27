export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject?: string;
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
