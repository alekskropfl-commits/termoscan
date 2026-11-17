import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-order',
  imports: [],
  templateUrl: './order.html',
  styleUrl: './order.scss',
})
export class Order {
  name = input('Naročilo');
  location = input('');
  date = input('');
  price = input('');
  status = input('Oddano');

 statusClass = computed(() => {
  if (this.status() === 'Potrjeno') {
    return 'confirmed';
  }
  if (this.status() === 'Opravljeno') {
    return 'finished';
  }
  return 'submitted';
});
}