import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormField } from '../form-field/form-field';

@Component({
  selector: 'app-register',
  imports: [FormField, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {}