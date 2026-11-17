import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminNewOrdersContainer } from './admin-new-orders-container';

describe('AdminNewOrdersContainer', () => {
  let component: AdminNewOrdersContainer;
  let fixture: ComponentFixture<AdminNewOrdersContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminNewOrdersContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminNewOrdersContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
