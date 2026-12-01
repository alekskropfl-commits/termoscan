import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  imports: [],
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.scss',
})
export class StatusBadge {
  status = input('Oddano');

  statusClass = computed(() => {
    if (this.status() === 'Potrjeno') {
      return 'confirmed';
    }
    if (this.status() === 'Opravljeno') {
      return 'finished';
    }
    return 'submitted';
  });
}