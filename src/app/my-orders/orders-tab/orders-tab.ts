import { Component, input, output } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
  selector: 'app-orders-tab',
  imports: [MatButtonToggleModule],
  templateUrl: './orders-tab.html',
  styleUrl: './orders-tab.scss',
})
export class OrdersTab {
  active = input('active');
  tabChange = output<string>();
}