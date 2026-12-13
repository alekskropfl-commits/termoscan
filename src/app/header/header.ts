import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faBars } from '@fortawesome/free-solid-svg-icons';
import { HeaderBtnContainer } from './header-btn-container/header-btn-container';

@Component({
  selector: 'app-header',
  imports: [HeaderBtnContainer, RouterLink,FaIconComponent],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  menuOpen = signal(false);
  faBars = faBars;
}