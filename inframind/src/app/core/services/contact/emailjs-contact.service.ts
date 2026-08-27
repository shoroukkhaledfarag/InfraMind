import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { ContactFormPayload, ContactResult } from '@core/models';
import { ContactService } from './contact.service';
import { EMAILJS_CONFIG } from '@core/tokens/contact.tokens';

@Injectable()
export class EmailjsContactService extends ContactService {
  private readonly config = inject(EMAILJS_CONFIG, { optional: true });

  submit(data: ContactFormPayload): Observable<ContactResult> {
    if (!this.config) {
      return throwError(() => new Error('EmailJS configuration is not provided'));
    }

    // Stub: integrate @emailjs/browser when backend is ready
    console.info('[EmailjsContactService] Would send via EmailJS:', data, this.config);
    return throwError(() => new Error('EmailJS integration not yet configured'));
  }
}
