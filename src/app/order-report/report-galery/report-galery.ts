import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-report-galery',
  imports: [],
  templateUrl: './report-galery.html',
  styleUrl: './report-galery.scss',
})
export class ReportGalery {
  selected = signal(1);
}