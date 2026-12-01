import { Component } from '@angular/core';
import { AdminSidePanel } from '../admin-side-panel/admin-side-panel';

@Component({
  selector: 'app-admin-layout',
  imports: [AdminSidePanel],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
})
export class AdminLayout {}