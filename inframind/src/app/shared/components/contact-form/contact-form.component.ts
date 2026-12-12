import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { ContactService } from '@core/services/contact/contact.service';
import { ContentService } from '@core/services/content.service';
import { ButtonComponent } from '../button/button.component';
import { AsArrayPipe } from '../../pipes/as-array.pipe';

/** contact: general enquiry · demo: demo request · partner: partnership enquiry */
export type ContactFormVariant = 'contact' | 'demo' | 'partner';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe, ButtonComponent, AsArrayPipe],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contactService = inject(ContactService);
  private readonly translate = inject(TranslateService);

  /** Solutions listed in the "Area of interest" dropdown */
  readonly solutions = toSignal(inject(ContentService).getSolutions(), { initialValue: [] });

  @Input() showSubject = true;
  @Input() variant: ContactFormVariant = 'contact';
  /** Pre-selects the "Area of interest" (a translated solution title) */
  @Input() set interest(value: string | undefined) {
    if (value) this.form.controls.interest.setValue(value);
  }
  @Input() submitLabelKey = 'contact.form.submit';
  @Input() fullWidth = false;

  @Output() submitted = new EventEmitter<void>();

  readonly submitting = signal(false);
  readonly statusMessage = signal('');
  readonly statusSuccess = signal(false);

  readonly form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    company: [''],
    interest: [''],
    region: [''],
    clientBase: [''],
    subject: [''],
    message: ['', Validators.required],
    // Honeypot: hidden from people, bots fill it in
    website: [''],
  });

  get messagePlaceholderKey(): string {
    return { contact: 'contact.form.messagePlaceholder', demo: 'demo.messagePlaceholder', partner: 'partner.form.messagePlaceholder' }[this.variant];
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.statusMessage.set('');

    const { website, ...fields } = this.form.getRawValue();
    // Demo and partner requests get a fixed subject so they stand out in the inbox
    const subjectKey = { contact: '', demo: 'demo.subject', partner: 'partner.form.subject' }[this.variant];
    const subject = subjectKey
      ? [this.translate.instant(subjectKey), fields.interest].filter(Boolean).join(': ')
      : fields.subject;
    const payload = { ...fields, subject, type: this.variant };
    // A filled honeypot means a bot: act as if it was sent, but send nothing
    const request$ = website
      ? of({ success: true, messageKey: 'contact.form.success' })
      : this.contactService.submit(payload as never);

    request$.subscribe({
      next: (result) => {
        this.submitting.set(false);
        this.statusSuccess.set(result.success);
        this.statusMessage.set(result.messageKey);
        if (result.success) {
          this.form.reset();
          this.submitted.emit();
        }
      },
      error: () => {
        this.submitting.set(false);
        this.statusSuccess.set(false);
        this.statusMessage.set('contact.form.error');
      },
    });
  }
}
