import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-flight-data-btn-container',
  imports: [RouterLink],
  templateUrl: './flight-data-btn-container.html',
  styleUrl: './flight-data-btn-container.scss',
})
export class FlightDataBtnContainer {
  print() {
    window.print();
  }
}