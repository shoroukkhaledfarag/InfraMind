import { InjectionToken } from '@angular/core';
import { EmailJsConfig, ApiContactConfig } from '@core/models';

export const EMAILJS_CONFIG = new InjectionToken<EmailJsConfig>('EMAILJS_CONFIG');
export const API_CONTACT_CONFIG = new InjectionToken<ApiContactConfig>('API_CONTACT_CONFIG');
