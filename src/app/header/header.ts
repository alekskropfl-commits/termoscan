import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderBtnContainer } from './header-btn-container/header-btn-container';

@Component({
  selector: 'app-header',
  imports: [HeaderBtnContainer, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  menuOpen = signal(false);
}