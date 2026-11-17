import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceDescription } from './service-description';

describe('ServiceDescription', () => {
  let component: ServiceDescription;
  let fixture: ComponentFixture<ServiceDescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceDescription],
    }).compileComponents();

    fixture = TestBed.createComponent(ServiceDescription);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
