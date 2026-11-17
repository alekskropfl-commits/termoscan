import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-btn',
  imports: [RouterLink],
  templateUrl: './hero-btn.html',
  styleUrl: './hero-btn.scss',
})
export class HeroBtn {
  content = input('Gumb');
  link = input('/');
}