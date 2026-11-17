import { Component, inject } from '@angular/core';
import { BookingStep } from './booking-step/booking-step';
import { BookingState } from '../booking-state';

@Component({
  selector: 'app-booking-steps',
  imports: [BookingStep],
  templateUrl: './booking-steps.html',
  styleUrl: './booking-steps.scss',
})
export class BookingSteps {
  booking = inject(BookingState);

  stateOf(number: number) {
    if (number < this.booking.step()) {
      return 'done';
    }
    if (number === this.booking.step()) {
      return 'active';
    }
    return 'todo';
  }
}