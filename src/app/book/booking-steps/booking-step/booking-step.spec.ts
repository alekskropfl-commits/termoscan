import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingStep } from './booking-step';

describe('BookingStep', () => {
  let component: BookingStep;
  let fixture: ComponentFixture<BookingStep>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingStep],
    }).compileComponents();

    fixture = TestBed.createComponent(BookingStep);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
