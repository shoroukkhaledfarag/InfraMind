import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { ContactFormPayload, ContactResult } from '@core/models';
import { ContactService } from './contact.service';

@Injectable()
export class MockContactService extends ContactService {
  submit(data: ContactFormPayload): Observable<ContactResult> {
    console.info('[MockContactService] Form submitted:', data);
    return of({
      success: true,
      messageKey: 'contact.form.success',
    }).pipe(delay(800));
  }
}
