import { Injectable, computed, signal } from '@angular/core';

@Injectable()
export class BookingState {
  step = signal(1);
  service = signal('');
  pricePerHa = signal(0);
  area = signal(0);

  price = computed(() => Math.round(this.area() * this.pricePerHa()));

  areaText = computed(() => this.area().toLocaleString('sl-SI') + ' ha');

  priceText = computed(() => {
    if (this.service() === '') {
      return '–';
    }
    if (this.pricePerHa() === 0) {
      return 'po dogovoru';
    }
    if (this.area() === 0) {
      return 'označite območje';
    }
    return this.price() + ' €';
  });

  canContinue = computed(() => {
    if (this.step() === 1) {
      return this.service() !== '';
    }
    if (this.step() === 2) {
      return this.area() > 0;
    }
    return true;
  });

  selectService(name: string, pricePerHa: number) {
    this.service.set(name);
    this.pricePerHa.set(pricePerHa);
  }

  next() {
    if (this.step() < 4) {
      this.step.set(this.step() + 1);
    }
  }

  prev() {
    if (this.step() > 1) {
      this.step.set(this.step() - 1);
    }
  }
}