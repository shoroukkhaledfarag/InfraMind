import { Observable } from 'rxjs';
import { ContactFormPayload, ContactResult } from '@core/models';

export abstract class ContactService {
  abstract submit(data: ContactFormPayload): Observable<ContactResult>;
}
