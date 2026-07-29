import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly isSubmitting = signal(false);
  protected readonly isSubmitted = signal(false);

  protected readonly services = [
    'Orthopedic',
  ];

  protected formData = {
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  };

  protected onSubmit() {
    if (!this.formData.name || !this.formData.phone || !this.formData.service) {
      return;
    }

    this.isSubmitting.set(true);
    
    // Simulate server response delay
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.isSubmitted.set(true);
      // Reset form
      this.formData = {
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        message: ''
      };
    }, 1800);
  }

  protected resetForm() {
    this.isSubmitted.set(false);
  }
}
