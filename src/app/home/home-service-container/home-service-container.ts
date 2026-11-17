import { Component } from '@angular/core';
import { ServiceCard } from './service-card/service-card'

@Component({
  selector: 'app-home-service-container',
  imports: [ServiceCard],
  templateUrl: './home-service-container.html',
  styleUrl: './home-service-container.scss',
})
export class HomeServiceContainer {}
