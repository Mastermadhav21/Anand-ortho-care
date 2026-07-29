import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Anaesthesiology } from './anaesthesiology';

describe('Anaesthesiology', () => {
  let component: Anaesthesiology;
  let fixture: ComponentFixture<Anaesthesiology>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Anaesthesiology],
    }).compileComponents();

    fixture = TestBed.createComponent(Anaesthesiology);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
