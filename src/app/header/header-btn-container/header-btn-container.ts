import { Component } from '@angular/core';
import { HeaderBtn } from './header-btn/header-btn';

@Component({
  selector: 'app-header-btn-container',
  imports: [HeaderBtn],
  templateUrl: './header-btn-container.html',
  styleUrl: './header-btn-container.scss',
})
export class HeaderBtnContainer {}
