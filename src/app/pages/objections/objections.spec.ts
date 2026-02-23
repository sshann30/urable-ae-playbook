import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Objections } from './objections';

describe('Objections', () => {
  let component: Objections;
  let fixture: ComponentFixture<Objections>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Objections]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Objections);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
