import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookingSum } from './booking-sum/booking-sum';
import { BookingBtnContainer } from './booking-btn-container/booking-btn-container';
import { BookingState } from '../booking-state';

@Component({
  selector: 'app-booking-description',
  imports: [BookingSum, BookingBtnContainer, RouterLink],
  templateUrl: './booking-description.html',
  styleUrl: './booking-description.scss',
})
export class BookingDescription {
  booking = inject(BookingState);
}