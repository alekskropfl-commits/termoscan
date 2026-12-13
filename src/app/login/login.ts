import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormField } from '../form-field/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  imports: [FormField, RouterLink, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {}