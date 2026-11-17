import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingBtnContainer } from './booking-btn-container';

describe('BookingBtnContainer', () => {
  let component: BookingBtnContainer;
  let fixture: ComponentFixture<BookingBtnContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingBtnContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(BookingBtnContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
