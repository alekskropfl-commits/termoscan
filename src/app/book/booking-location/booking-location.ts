import { Component, ElementRef, OnDestroy, afterNextRender, inject, viewChild } from '@angular/core';
import * as L from 'leaflet';
import { LocationZoom } from './location-zoom/location-zoom';
import { BookingState } from '../booking-state';

@Component({
  selector: 'app-booking-location',
  imports: [LocationZoom],
  templateUrl: './booking-location.html',
  styleUrl: './booking-location.scss',
})

export class BookingLocation implements OnDestroy {
  booking = inject(BookingState);
  mapCanvas = viewChild.required<ElementRef<HTMLDivElement>>('mapCanvas');

  private map!: L.Map;
  private polygon!: L.Polygon;
  private markers = L.layerGroup();
  private points: L.LatLng[] = [];

  constructor() {
    afterNextRender(() => this.createMap());
  }

  private createMap() {
    this.map = L.map(this.mapCanvas().nativeElement, {
      center: [46.42, 15.87],
      zoom: 16,
      zoomControl: false,
      doubleClickZoom: false,
    });

    const streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap',
});

const satellite = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  {
    maxZoom: 19,
    attribution: '© Esri',
  }
);

satellite.addTo(this.map);

L.control
  .layers(
    { Satelit: satellite, Zemljevid: streets },
    {},
    { position: 'bottomright', collapsed: false }
  )
  .addTo(this.map);

    this.polygon = L.polygon([], {
      color: '#e8590c',
      weight: 3,
      fillOpacity: 0.2,
    }).addTo(this.map);

    this.markers.addTo(this.map);

    this.map.on('click', (event: L.LeafletMouseEvent) => this.addPoint(event.latlng));
  }

  private addPoint(point: L.LatLng) {
    this.points.push(point);
    this.polygon.setLatLngs(this.points);

    L.circleMarker(point, {
      radius: 6,
      color: '#ffffff',
      weight: 2,
      fillColor: '#e8590c',
      fillOpacity: 1,
    }).addTo(this.markers);

    this.booking.area.set(this.calculateArea());
  }

  clear() {
    this.points = [];
    this.polygon.setLatLngs([]);
    this.markers.clearLayers();
    this.booking.area.set(0);
  }

  zoomIn() {
    this.map.zoomIn();
  }

  zoomOut() {
    this.map.zoomOut();
  }

  private calculateArea(): number {
    if (this.points.length < 3) {
      return 0;
    }

    const earthRadius = 6378137;
    const lat0 = (this.points[0].lat * Math.PI) / 180;

    const xy = this.points.map((p) => ({
      x: earthRadius * ((p.lng * Math.PI) / 180) * Math.cos(lat0),
      y: earthRadius * ((p.lat * Math.PI) / 180),
    }));

    let sum = 0;
    for (let i = 0; i < xy.length; i++) {
      const a = xy[i];
      const b = xy[(i + 1) % xy.length];
      sum += a.x * b.y - b.x * a.y;
    }

    const squareMeters = Math.abs(sum) / 2;
    return Math.round((squareMeters / 10000) * 100) / 100;
  }

  ngOnDestroy() {
    this.map?.remove();
  }
}