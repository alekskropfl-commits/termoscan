import { Component, input } from '@angular/core';

@Component({
  selector: 'app-service-description',
  imports: [],
  templateUrl: './service-description.html',
  styleUrl: './service-description.scss',
})
export class ServiceDescription {
  text = input('');
}