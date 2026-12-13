import { Component } from '@angular/core';
import { FormField } from '../form-field/form-field';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {faPhone, faEnvelope, faLocationDot, faClock} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-contact',
  imports: [FormField, MatButtonModule, FaIconComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  faPhone = faPhone;
  faEnvelope = faEnvelope;
  faLocationDot = faLocationDot;
  faClock = faClock;
}