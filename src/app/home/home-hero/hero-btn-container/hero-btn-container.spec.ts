import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroBtnContainer } from './hero-btn-container';

describe('HeroBtnContainer', () => {
  let component: HeroBtnContainer;
  let fixture: ComponentFixture<HeroBtnContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroBtnContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroBtnContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
