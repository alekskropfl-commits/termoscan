import { Component, computed, input } from '@angular/core';
import { StatusBadge } from '../../../status-badge/status-badge';

@Component({
  selector: 'app-order',
  imports: [StatusBadge],
  templateUrl: './order.html',
  styleUrl: './order.scss',
})
export class Order {
  name = input('Naročilo');
  location = input('');
  date = input('');
  price = input('');
  status = input('Oddano');

}