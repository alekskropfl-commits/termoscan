import { Component, signal } from '@angular/core';
import { AdminSidePanel } from '../admin-side-panel/admin-side-panel';
import { OrdersFilters } from './orders-filters/orders-filters';
import { Order } from '../my-orders/orders-container/order/order';
import { OrdersContainer } from '../my-orders/orders-container/orders-container';
import { AdminLayout } from '../admin-layout/admin-layout';
@Component({
  selector: 'app-admin-orders',
  imports: [AdminSidePanel, OrdersFilters, Order, OrdersContainer, AdminLayout],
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