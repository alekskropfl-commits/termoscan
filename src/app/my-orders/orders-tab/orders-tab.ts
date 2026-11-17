import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-orders-tab',
  imports: [],
  templateUrl: './orders-tab.html',
  styleUrl: './orders-tab.scss',
})
export class OrdersTab {
  active = input('active');
  tabChange = output<string>();
}