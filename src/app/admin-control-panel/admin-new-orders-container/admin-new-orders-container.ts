import { Component, signal } from '@angular/core';
import { Order } from '../../my-orders/orders-container/order/order';
import { BtnContainer } from './btn-container/btn-container';

@Component({
  selector: 'app-admin-new-orders-container',
  imports: [Order, BtnContainer],
  templateUrl: './admin-new-orders-container.html',
  styleUrl: './admin-new-orders-container.scss',
})
export class AdminNewOrdersContainer {
  order1 = signal('Oddano');
  order2 = signal('Oddano');
  order3 = signal('Oddano');
}