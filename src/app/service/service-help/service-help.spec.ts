import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceHelp } from './service-help';

describe('ServiceHelp', () => {
  let component: ServiceHelp;
  let fixture: ComponentFixture<ServiceHelp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceHelp],
    }).compileComponents();

    fixture = TestBed.createComponent(ServiceHelp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
