import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormField } from '../form-field/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-register',
  imports: [FormField, RouterLink, MatButtonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {}