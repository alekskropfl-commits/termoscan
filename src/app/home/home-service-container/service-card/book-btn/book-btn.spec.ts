import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookBtn } from './book-btn';

describe('BookBtn', () => {
  let component: BookBtn;
  let fixture: ComponentFixture<BookBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookBtn],
    }).compileComponents();

    fixture = TestBed.createComponent(BookBtn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
