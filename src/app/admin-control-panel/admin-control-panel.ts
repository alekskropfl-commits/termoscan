import { Component } from '@angular/core';
import { AdminSidePanel } from '../admin-side-panel/admin-side-panel';
import { AdminFastInfo } from './admin-fast-info/admin-fast-info';
import { AdminNewOrdersContainer } from './admin-new-orders-container/admin-new-orders-container';
import { AdminCalendar } from './admin-calendar/admin-calendar';

@Component({
  selector: 'app-admin-control-panel',
  imports: [AdminSidePanel, AdminFastInfo, AdminNewOrdersContainer, AdminCalendar],
  templateUrl: './admin-control-panel.html',
  styleUrl: './admin-control-panel.scss',
})
export class AdminControlPanel {}