import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroBtn } from './hero-btn';

describe('HeroBtn', () => {
  let component: HeroBtn;
  let fixture: ComponentFixture<HeroBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroBtn],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroBtn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
