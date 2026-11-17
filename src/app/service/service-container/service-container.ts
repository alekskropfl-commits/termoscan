import { Component } from '@angular/core';
import { ServiceCard } from '../../home/home-service-container/service-card/service-card';

@Component({
  selector: 'app-service-container',
  imports: [ServiceCard],
  templateUrl: './service-container.html',
  styleUrl: './service-container.scss',
})
export class ServiceContainer {}