import { Component } from '@angular/core';
import { AdminLayout } from '../admin-layout/admin-layout';
import { AdminFastInfo } from './admin-fast-info/admin-fast-info';
import { AdminNewOrdersContainer } from './admin-new-orders-container/admin-new-orders-container';
import { AdminCalendar } from './admin-calendar/admin-calendar';

@Component({
  selector: 'app-admin-control-panel',
  imports: [AdminLayout, AdminFastInfo, AdminNewOrdersContainer, AdminCalendar],
  templateUrl: './admin-control-panel.html',
  styleUrl: './admin-control-panel.scss',
})
export class AdminControlPanel {}