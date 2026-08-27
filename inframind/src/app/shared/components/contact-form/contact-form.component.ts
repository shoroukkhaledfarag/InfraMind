import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { ContactService } from '@core/services/contact/contact.service';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe, ButtonComponent],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contactService = inject(ContactService);

  @Input() showSubject = true;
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
    subject: [''],
    message: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.statusMessage.set('');

    this.contactService.submit(this.form.getRawValue() as never).subscribe({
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
