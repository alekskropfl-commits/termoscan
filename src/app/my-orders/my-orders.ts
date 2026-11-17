import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrdersTab } from './orders-tab/orders-tab';
import { OrdersContainer } from './orders-container/orders-container';
import { Order } from './orders-container/order/order';
import { ServiceHelp } from '../service/service-help/service-help';

@Component({
  selector: 'app-my-orders',
  imports: [OrdersTab, OrdersContainer, Order, ServiceHelp, RouterLink],
  templateUrl: './my-orders.html',
  styleUrl: './my-orders.scss',
})
export class MyOrders {
  tab = signal('active');
}