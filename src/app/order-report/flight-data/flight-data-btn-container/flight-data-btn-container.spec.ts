import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightDataBtnContainer } from './flight-data-btn-container';

describe('FlightDataBtnContainer', () => {
  let component: FlightDataBtnContainer;
  let fixture: ComponentFixture<FlightDataBtnContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightDataBtnContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(FlightDataBtnContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
