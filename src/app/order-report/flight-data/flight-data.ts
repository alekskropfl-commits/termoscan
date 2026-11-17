import { Component } from '@angular/core';
import { FlightDataBtnContainer } from './flight-data-btn-container/flight-data-btn-container';

@Component({
  selector: 'app-flight-data',
  imports: [FlightDataBtnContainer],
  templateUrl: './flight-data.html',
  styleUrl: './flight-data.scss',
})
export class FlightData {}