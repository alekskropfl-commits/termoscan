import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-side-panel',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-side-panel.html',
  styleUrl: './admin-side-panel.scss',
})
export class AdminSidePanel {}