import { Component } from '@angular/core';
import { HomeHero } from './home-hero/home-hero';
import { HomeServiceContainer } from './home-service-container/home-service-container';

@Component({
  selector: 'app-home',
  imports: [HomeHero, HomeServiceContainer],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}