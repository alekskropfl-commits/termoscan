import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeServiceContainer } from './home-service-container';

describe('HomeServiceContainer', () => {
  let component: HomeServiceContainer;
  let fixture: ComponentFixture<HomeServiceContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeServiceContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeServiceContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
