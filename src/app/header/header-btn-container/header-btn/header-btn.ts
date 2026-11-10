import { Component, input } from '@angular/core';

@Component({
  selector: 'app-header-btn',
  imports: [],
  templateUrl: './header-btn.html',
  styleUrl: './header-btn.scss',
})
export class HeaderBtn {
  Content = input<string>('Gumb');
};
