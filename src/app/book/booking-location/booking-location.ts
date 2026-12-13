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
  mapWrapper = viewChild.required<ElementRef<HTMLDivElement>>('mapWrapper');

  private map!: L.Map;
  private polygon!: L.Polygon;
  private markers: L.Marker[] = [];

  constructor() {
    afterNextRender(() => this.createMap());
  }

  private createMap() {
    this.map = L.map(this.mapCanvas().nativeElement, {
      center: [46.42, 15.87],
      zoom: 10,
      zoomControl: false,
      doubleClickZoom: false,
    });

    const roads = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 19 }
    );

    const places = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 19 }
    );
  
    const topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
      maxZoom: 17,
      attribution: '© OpenStreetMap, SRTM | © OpenTopoMap',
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
    roads.addTo(this.map);
    places.addTo(this.map);
    topo.addTo(this.map);

    const isMobile = window.innerWidth < 700;

    L.control
      .layers(
        { Satelit: satellite, Zemljevid: streets, Topografska: topo },
        { Ceste: roads, 'Meje in kraji': places },
        {
          position: isMobile ? 'topleft' : 'bottomright',
          collapsed: isMobile,
        }
      )
      .addTo(this.map);

        this.polygon = L.polygon([], {
          color: '#e8590c',
          weight: 1,
          fillOpacity: 0.2,
        }).addTo(this.map);

        this.map.on('click', (event: L.LeafletMouseEvent) => this.addPoint(event.latlng));
  }

  private addPoint(point: L.LatLng) {
    const marker = L.marker(point, {
      draggable: true,
      icon: L.divIcon({ className: 'map-point', iconSize: [16, 16] }),
    }).addTo(this.map);

    marker.on('drag', () => this.updateShape());
    marker.on('contextmenu', () => this.removePoint(marker));

    this.markers.push(marker);
    this.updateShape();
  }

  private removePoint(marker: L.Marker) {
    marker.remove();
    this.markers = this.markers.filter((m) => m !== marker);
    this.updateShape();
  }

  private updateShape() {
    const points = this.markers.map((m) => m.getLatLng());
    this.polygon.setLatLngs(points);
    this.booking.area.set(this.calculateArea(points));
  }

  undo() {
    const last = this.markers[this.markers.length - 1];
    if (last) {
      this.removePoint(last);
    }
  }

  clear() {
    this.markers.forEach((m) => m.remove());
    this.markers = [];
    this.updateShape();
  }

  zoomIn() {
    this.map.zoomIn();
  }

  zoomOut() {
    this.map.zoomOut();
  }

  toggleFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      this.mapWrapper().nativeElement.requestFullscreen();
    }
  }

  private calculateArea(points: L.LatLng[]): number {
    if (points.length < 3) {
      return 0;
    }

    const earthRadius = 6378137;
    const lat0 = (points[0].lat * Math.PI) / 180;

    const xy = points.map((p) => ({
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