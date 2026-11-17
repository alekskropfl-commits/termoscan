import { Component } from '@angular/core';
import { BookingSteps } from './booking-steps/booking-steps';
import { BookingDescription } from './booking-description/booking-description';
import { BookingLocation } from './booking-location/booking-location';
import { BookingState } from './booking-state';

@Component({
  selector: 'app-book',
  imports: [BookingSteps, BookingDescription, BookingLocation],
  providers: [BookingState],
  templateUrl: './book.html',
  styleUrl: './book.scss',
})
export class Book {}