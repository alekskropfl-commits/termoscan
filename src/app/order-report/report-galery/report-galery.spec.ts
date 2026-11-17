import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportGalery } from './report-galery';

describe('ReportGalery', () => {
  let component: ReportGalery;
  let fixture: ComponentFixture<ReportGalery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportGalery],
    }).compileComponents();

    fixture = TestBed.createComponent(ReportGalery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
