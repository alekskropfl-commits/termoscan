import { Component } from '@angular/core';
import { HeroBtnContainer } from './hero-btn-container/hero-btn-container';

@Component({
  selector: 'app-home-hero',
  imports: [HeroBtnContainer],
  templateUrl: './home-hero.html',
  styleUrl: './home-hero.scss',
})
export class HomeHero {}