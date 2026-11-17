import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceImageContainer } from './service-image-container';

describe('ServiceImageContainer', () => {
  let component: ServiceImageContainer;
  let fixture: ComponentFixture<ServiceImageContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceImageContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(ServiceImageContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
