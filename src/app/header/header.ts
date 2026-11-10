import { Component } from '@angular/core';
import { HeaderBtnContainer } from './header-btn-container/header-btn-container';


@Component({
  selector: 'app-header',
  imports: [HeaderBtnContainer],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {}
