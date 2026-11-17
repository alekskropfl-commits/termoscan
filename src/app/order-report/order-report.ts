import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReportGalery } from './report-galery/report-galery';
import { ReportData } from './report-data/report-data';
import { FlightData } from './flight-data/flight-data';

@Component({
  selector: 'app-order-report',
  imports: [RouterLink, ReportGalery, ReportData, FlightData],
  templateUrl: './order-report.html',
  styleUrl: './order-report.scss',
})
export class OrderReport {}