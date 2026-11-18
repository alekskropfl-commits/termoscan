import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormField } from '../form-field/form-field';

@Component({
  selector: 'app-login',
  imports: [FormField, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {}