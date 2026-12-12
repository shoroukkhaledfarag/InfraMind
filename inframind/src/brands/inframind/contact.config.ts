import { EmailJsConfig } from '@core/models';

/**
 * EmailJS settings for the contact form (https://dashboard.emailjs.com).
 * The template should send to info@inframindtech.net and use these variables:
 * {{name}} {{email}} {{phone}} {{company}} {{interest}} {{subject}} {{message}}
 * plus {{type}} (contact, demo or partner) and, for partner requests, {{region}} {{clientBase}}.
 * These values are public by design (they run in the browser), so they are safe to commit.
 * Until all three are filled in, the form shows an error instead of pretending to send.
 */
export const contactConfig: EmailJsConfig = {
  serviceId: '',
  templateId: '',
  publicKey: '',
};
