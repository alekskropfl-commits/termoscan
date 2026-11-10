import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderBtnContainer } from './header-btn-container';

describe('HeaderBtnContainer', () => {
  let component: HeaderBtnContainer;
  let fixture: ComponentFixture<HeaderBtnContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderBtnContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderBtnContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
