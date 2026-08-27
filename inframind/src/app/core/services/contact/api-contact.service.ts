import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { ContactFormPayload, ContactResult } from '@core/models';
import { ContactService } from './contact.service';
import { API_CONTACT_CONFIG } from '@core/tokens/contact.tokens';

@Injectable()
export class ApiContactService extends ContactService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(API_CONTACT_CONFIG, { optional: true });

  submit(data: ContactFormPayload): Observable<ContactResult> {
    if (!this.config) {
      return throwError(() => new Error('API contact configuration is not provided'));
    }

    return this.http.post<{ success: boolean }>(this.config.endpoint, data).pipe(
      map((response) => ({
        success: response.success,
        messageKey: response.success ? 'contact.form.success' : 'contact.form.error',
      })),
      catchError(() =>
        throwError(() => ({
          success: false,
          messageKey: 'contact.form.error',
        }))
      )
    );
  }
}
