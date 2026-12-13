import { Component, input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-form-field',
  imports: [MatInputModule, MatFormFieldModule],
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormField {
  inputId = input('');
  label = input('Polje');
  type = input('text');
  placeholder = input('');
}