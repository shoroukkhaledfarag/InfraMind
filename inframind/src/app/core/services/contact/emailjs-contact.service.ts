import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { ContactFormPayload, ContactResult } from '@core/models';
import { ContactService } from './contact.service';
import { EMAILJS_CONFIG } from '@core/tokens/contact.tokens';

const EMAILJS_SEND_URL = 'https://api.emailjs.com/api/v1.0/email/send';

/** Sends contact form messages through the EmailJS REST API. */
@Injectable()
export class EmailjsContactService extends ContactService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(EMAILJS_CONFIG, { optional: true });

  submit(data: ContactFormPayload): Observable<ContactResult> {
    const failed: ContactResult = { success: false, messageKey: 'contact.form.error' };
    const { serviceId, templateId, publicKey } = this.config ?? {};

    if (!serviceId || !templateId || !publicKey) {
      console.error('[EmailjsContactService] EmailJS keys are missing in contact.config.ts; message not sent.');
      return of(failed);
    }

    const body = {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: { ...data },
    };

    return this.http.post(EMAILJS_SEND_URL, body, { responseType: 'text' }).pipe(
      map((): ContactResult => ({ success: true, messageKey: 'contact.form.success' })),
      catchError(() => of(failed))
    );
  }
}
