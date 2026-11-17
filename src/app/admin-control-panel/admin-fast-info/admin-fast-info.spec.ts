import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminFastInfo } from './admin-fast-info';

describe('AdminFastInfo', () => {
  let component: AdminFastInfo;
  let fixture: ComponentFixture<AdminFastInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminFastInfo],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminFastInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
