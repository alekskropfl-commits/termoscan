import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminSidePanel } from './admin-side-panel';

describe('AdminSidePanel', () => {
  let component: AdminSidePanel;
  let fixture: ComponentFixture<AdminSidePanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminSidePanel],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminSidePanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
