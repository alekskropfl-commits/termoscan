import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';


@Component({
  selector: 'app-header-btn',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header-btn.html',
  styleUrl: './header-btn.scss',
})
export class HeaderBtn {
  Content = input<string>('Gumb');
  link = input('/');

};
