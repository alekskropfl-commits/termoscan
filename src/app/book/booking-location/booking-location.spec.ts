import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingLocation } from './booking-location';

describe('BookingLocation', () => {
  let component: BookingLocation;
  let fixture: ComponentFixture<BookingLocation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingLocation],
    }).compileComponents();

    fixture = TestBed.createComponent(BookingLocation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
