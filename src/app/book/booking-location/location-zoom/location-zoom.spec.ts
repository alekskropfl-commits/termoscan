import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationZoom } from './location-zoom';

describe('LocationZoom', () => {
  let component: LocationZoom;
  let fixture: ComponentFixture<LocationZoom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocationZoom],
    }).compileComponents();

    fixture = TestBed.createComponent(LocationZoom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
