import { Component, signal } from '@angular/core';
import { AdminSidePanel } from '../admin-side-panel/admin-side-panel';
import { OrdersFilters } from './orders-filters/orders-filters';
import { OrderContainer } from './order-container/order-container';
import { Order } from '../my-orders/orders-container/order/order';

@Component({
  selector: 'app-admin-orders',
  imports: [AdminSidePanel, OrdersFilters, OrderContainer, Order],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.scss',
})
export class AdminOrders {
  filter = signal('Vsa');
  search = signal('');

  isHidden(name: string, status: string) {
    const wrongStatus = this.filter() !== 'Vsa' && this.filter() !== status;
    const wrongName = !name.toLowerCase().includes(this.search().toLowerCase());
    return wrongStatus || wrongName;
  }
}