import { Component, inject } from '@angular/core';
import { BookingState } from '../../booking-state';

@Component({
  selector: 'app-booking-sum',
  imports: [],
  templateUrl: './booking-sum.html',
  styleUrl: './booking-sum.scss',
})
export class BookingSum {
  booking = inject(BookingState);
}