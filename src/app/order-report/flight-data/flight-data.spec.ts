import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightData } from './flight-data';

describe('FlightData', () => {
  let component: FlightData;
  let fixture: ComponentFixture<FlightData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightData],
    }).compileComponents();

    fixture = TestBed.createComponent(FlightData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
