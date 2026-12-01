import { Component } from '@angular/core';
import { FormField } from '../form-field/form-field';

@Component({
  selector: 'app-contact',
  imports: [FormField],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {}