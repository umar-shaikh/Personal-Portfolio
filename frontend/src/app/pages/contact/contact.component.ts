import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="contact-page section">
      <div class="container">
        <div class="contact-grid">
          <!-- Contact Info -->
          <div class="contact-info">
            <div class="section-label">Get In Touch</div>
            <h1 class="contact-title">Let's Work Together</h1>
            <p class="contact-desc">
              Have a project in mind or just want to say hello? I'd love to hear from you.
              Fill out the form and I'll get back to you as soon as possible.
            </p>

            <div class="contact-details">
              <div class="contact-item">
                <div class="item-icon">
                  <i class="fas fa-envelope"></i>
                </div>
                <div class="item-content">
                  <span class="item-label">Email</span>
                  <a href="mailto:umar.shaikh@email.com">umar.shayikh&#64;gmail.com</a>
                </div>
              </div>

              <div class="contact-item">
                <div class="item-icon">
                  <i class="fas fa-phone"></i>
                </div>
                <div class="item-content">
                  <span class="item-label">Phone</span>
                  <a href="tel:+919876543210">+91 9370939049 </a>
                </div>
              </div>

              <div class="contact-item">
                <div class="item-icon">
                  <i class="fas fa-map-marker-alt"></i>
                </div>
                <div class="item-content">
                  <span class="item-label">Location</span>
                  <span>Pune, Maharashtra, India</span>
                </div>
              </div>
            </div>

            <div class="social-section">
              <span class="social-label">Follow Me</span>
              <div class="social-links">
                <a href="https://github.com/umar-shaikh" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <i class="fab fa-github"></i>
                </a>
                <a href="https://linkedin.com/in/umarshaikh" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <i class="fab fa-linkedin"></i>
                </a>
                <a href="https://twitter.com/umarshayikh" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <i class="fab fa-twitter"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="contact-form-wrapper">
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">
              <div class="alert alert-success" *ngIf="successMessage">
                <i class="fas fa-check-circle"></i> {{successMessage}}
              </div>

              <div class="alert alert-error" *ngIf="errorMessage">
                <i class="fas fa-exclamation-circle"></i> {{errorMessage}}
              </div>

              <div class="form-group">
                <label for="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  formControlName="name"
                  placeholder="John Doe"
                  [class.error]="contactForm.get('name')?.invalid && contactForm.get('name')?.touched">
                <span class="error-msg" *ngIf="contactForm.get('name')?.invalid && contactForm.get('name')?.touched">
                  Name is required
                </span>
              </div>

              <div class="form-group">
                <label for="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  formControlName="email"
                  placeholder="john@example.com"
                  [class.error]="contactForm.get('email')?.invalid && contactForm.get('email')?.touched">
                <span class="error-msg" *ngIf="contactForm.get('email')?.invalid && contactForm.get('email')?.touched">
                  Valid email is required
                </span>
              </div>

              <div class="form-group">
                <label for="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  formControlName="subject"
                  placeholder="Project Inquiry"
                  [class.error]="contactForm.get('subject')?.invalid && contactForm.get('subject')?.touched">
                <span class="error-msg" *ngIf="contactForm.get('subject')?.invalid && contactForm.get('subject')?.touched">
                  Subject is required
                </span>
              </div>

              <div class="form-group">
                <label for="message">Message</label>
                <textarea
                  id="message"
                  formControlName="message"
                  placeholder="Tell me about your project..."
                  rows="5"
                  [class.error]="contactForm.get('message')?.invalid && contactForm.get('message')?.touched"></textarea>
                <span class="error-msg" *ngIf="contactForm.get('message')?.invalid && contactForm.get('message')?.touched">
                  Message is required (min 10 characters)
                </span>
              </div>

              <button type="submit" class="btn btn-primary btn-submit" [disabled]="contactForm.invalid || submitting">
                <i class="fas fa-paper-plane" *ngIf="!submitting"></i>
                <i class="fas fa-spinner fa-spin" *ngIf="submitting"></i>
                {{submitting ? 'Sending...' : 'Send Message'}}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-page {
      padding-top: calc(var(--nav-height) + var(--space-xl));
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: var(--space-2xl);
      align-items: start;
    }

    .contact-info {
      position: sticky;
      top: calc(var(--nav-height) + var(--space-xl));
    }

    .contact-title {
      font-family: var(--font-display);
      font-size: clamp(1.75rem, 4vw, 2.5rem);
      font-weight: 800;
      margin-bottom: var(--space-md);
    }

    .contact-desc {
      color: var(--color-text-muted);
      line-height: 1.8;
      margin-bottom: var(--space-xl);
    }

    .contact-details {
      display: flex;
      flex-direction: column;
      gap: var(--space-lg);
      margin-bottom: var(--space-xl);
    }

    .contact-item {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }

    .item-icon {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      color: var(--color-accent);
      font-size: 1rem;
    }

    .item-content {
      display: flex;
      flex-direction: column;
    }

    .item-label {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--color-text-faded);
    }

    .item-content a,
    .item-content span:last-child {
      color: var(--color-text);
      font-size: 0.9rem;
      text-decoration: none;
    }

    .item-content a:hover {
      color: var(--color-accent);
    }

    .social-section {
      display: flex;
      align-items: center;
      gap: var(--space-lg);
    }

    .social-label {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--color-text-faded);
    }

    .social-links {
      display: flex;
      gap: var(--space-sm);
    }

    .social-links a {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      color: var(--color-text-muted);
      transition: all var(--transition-base);
    }

    .social-links a:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
      transform: translateY(-3px);
    }

    /* Form */
    .contact-form-wrapper {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      padding: var(--space-xl);
    }

    .form-group {
      margin-bottom: var(--space-lg);
    }

    .form-group label {
      display: block;
      font-family: var(--font-mono);
      font-size: 0.7rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--color-text-muted);
      margin-bottom: var(--space-sm);
    }

    .form-group input.error,
    .form-group textarea.error {
      border-color: var(--color-error);
    }

    .error-msg {
      display: block;
      font-size: 0.75rem;
      color: var(--color-error);
      margin-top: var(--space-xs);
    }

    .btn-submit {
      width: 100%;
      margin-top: var(--space-md);
    }

    .btn-submit:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .contact-grid {
        grid-template-columns: 1fr;
      }

      .contact-info {
        position: relative;
        top: 0;
      }
    }
  `]
})
export class ContactComponent {
  contactForm: FormGroup;
  submitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(3)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.apiService.sendMessage(this.contactForm.value).subscribe({
      next: (response) => {
        this.submitting = false;
        if (response.success) {
          this.successMessage = response.message;
          this.contactForm.reset();
        } else {
          this.errorMessage = response.message;
        }
      },
      error: (error) => {
        this.submitting = false;
        this.errorMessage = 'Failed to send message. Please try again later.';
        console.error('Error sending message:', error);
      }
    });
  }
}
