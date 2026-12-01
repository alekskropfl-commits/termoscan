import { Component, output } from '@angular/core';

@Component({
  selector: 'app-location-zoom',
  imports: [],
  templateUrl: './location-zoom.html',
  styleUrl: './location-zoom.scss',
})

export class LocationZoom {
  zoomIn = output();
  zoomOut = output();
  fullscreen = output();
}