import { Component, input } from '@angular/core';

@Component({
  selector: 'app-booking-step',
  imports: [],
  templateUrl: './booking-step.html',
  styleUrl: './booking-step.scss',
})

export class BookingStep {
  number = input('1');
  label = input('Korak');
  state = input('todo');
}