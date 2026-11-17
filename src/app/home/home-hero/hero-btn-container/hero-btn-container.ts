import { Component } from '@angular/core';
import { HeroBtn } from './hero-btn/hero-btn';

@Component({
  selector: 'app-hero-btn-container',
  imports: [HeroBtn],
  templateUrl: './hero-btn-container.html',
  styleUrl: './hero-btn-container.scss',
})
export class HeroBtnContainer {}