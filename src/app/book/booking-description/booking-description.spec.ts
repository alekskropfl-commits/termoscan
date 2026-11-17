import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingDescription } from './booking-description';

describe('BookingDescription', () => {
  let component: BookingDescription;
  let fixture: ComponentFixture<BookingDescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingDescription],
    }).compileComponents();

    fixture = TestBed.createComponent(BookingDescription);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
