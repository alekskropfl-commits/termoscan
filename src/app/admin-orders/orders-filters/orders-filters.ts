import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-orders-filters',
  imports: [],
  templateUrl: './orders-filters.html',
  styleUrl: './orders-filters.scss',
})
export class OrdersFilters {
  active = input('Vsa');
  filterChange = output<string>();
  searchChange = output<string>();
}