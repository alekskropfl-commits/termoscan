import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingSteps } from './booking-steps';

describe('BookingSteps', () => {
  let component: BookingSteps;
  let fixture: ComponentFixture<BookingSteps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingSteps],
    }).compileComponents();

    fixture = TestBed.createComponent(BookingSteps);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
