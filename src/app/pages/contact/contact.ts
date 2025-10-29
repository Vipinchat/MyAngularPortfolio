import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Resume } from '../../service/resume';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-contact',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  constructor(public resume:Resume){}
contact = { name: '', email: '', message: '' };
  formAlert = '';

  async onSubmit(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        this.formAlert = ' Message sent successfully!';
        this.contact = { name: '', email: '', message: '' }; // reset model
        form.reset();
      } else {
        this.formAlert = ' Something went wrong. Please try again.';
      }
    } catch (error) {
      this.formAlert = ' Network error. Please check your connection.';
    }

    // Hide alert automatically after 5 seconds
    setTimeout(() => (this.formAlert = ''), 5000);
  }
}
