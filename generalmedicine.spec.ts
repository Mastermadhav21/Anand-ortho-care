import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Generalmedicine } from './generalmedicine';

describe('Generalmedicine', () => {
  let component: Generalmedicine;
  let fixture: ComponentFixture<Generalmedicine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Generalmedicine],
    }).compileComponents();

    fixture = TestBed.createComponent(Generalmedicine);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
