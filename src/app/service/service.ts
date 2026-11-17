import { Component } from '@angular/core';
import { ServiceContainer } from './service-container/service-container';
import { ServiceHelp } from './service-help/service-help';

@Component({
  selector: 'app-service',
  imports: [ServiceContainer, ServiceHelp],
  templateUrl: './service.html',
  styleUrl: './service.scss',
})
export class Service {}