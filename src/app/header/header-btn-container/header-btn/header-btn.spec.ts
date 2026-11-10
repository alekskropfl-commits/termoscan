import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderBtn } from './header-btn';

describe('HeaderBtn', () => {
  let component: HeaderBtn;
  let fixture: ComponentFixture<HeaderBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderBtn],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderBtn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
