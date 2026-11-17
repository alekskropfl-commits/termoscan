import { Component, output } from '@angular/core';

@Component({
  selector: 'app-btn-container',
  imports: [],
  templateUrl: './btn-container.html',
  styleUrl: './btn-container.scss',
})
export class BtnContainer {
  confirm = output();
  reject = output();
}