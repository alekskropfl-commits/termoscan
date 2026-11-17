import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookBtn } from './book-btn/book-btn';

@Component({
  selector: 'app-service-card',
  imports: [BookBtn, RouterLink],
  templateUrl: './service-card.html',
  styleUrl: './service-card.scss',
})
export class ServiceCard {
  id = input('travnik');
  title = input('Naziv storitve');
  description = input('Opis storitve');
  price = input('po dogovoru');
}