import { Component, inject } from '@angular/core';
import { BookingState } from '../../booking-state';

@Component({
  selector: 'app-booking-btn-container',
  imports: [],
  templateUrl: './booking-btn-container.html',
  styleUrl: './booking-btn-container.scss',
})
export class BookingBtnContainer {
  booking = inject(BookingState);
}