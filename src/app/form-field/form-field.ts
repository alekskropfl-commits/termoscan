import { Component, input } from '@angular/core';

@Component({
  selector: 'app-form-field',
  imports: [],
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormField {
  inputId = input('');
  label = input('Polje');
  type = input('text');
  placeholder = input('');
}