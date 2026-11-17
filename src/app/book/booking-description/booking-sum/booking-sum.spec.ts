import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingSum } from './booking-sum';

describe('BookingSum', () => {
  let component: BookingSum;
  let fixture: ComponentFixture<BookingSum>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingSum],
    }).compileComponents();

    fixture = TestBed.createComponent(BookingSum);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
