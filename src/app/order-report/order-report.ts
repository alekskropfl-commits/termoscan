import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReportGalery } from './report-galery/report-galery';
import { ReportData } from './report-data/report-data';
import { FlightData } from './flight-data/flight-data';
import { StatusBadge } from '../status-badge/status-badge';

@Component({
  selector: 'app-order-report',
  imports: [RouterLink, ReportGalery, ReportData, FlightData, StatusBadge],
  templateUrl: './order-report.html',
  styleUrl: './order-report.scss',
})
export class OrderReport {}