import { Component, output } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faPlus, faMinus, faExpand } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-location-zoom',
  imports: [FaIconComponent],
  templateUrl: './location-zoom.html',
  styleUrl: './location-zoom.scss',
})
export class LocationZoom {
  zoomIn = output();
  zoomOut = output();
  fullscreen = output();

  faPlus = faPlus;
  faMinus = faMinus;
  faExpand = faExpand;
}