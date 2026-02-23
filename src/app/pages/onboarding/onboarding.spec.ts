import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Onboarding } from './onboarding';

describe('Onboarding', () => {
  let component: Onboarding;
  let fixture: ComponentFixture<Onboarding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Onboarding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Onboarding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle checklist items', () => {
    expect(component.checklist().every(item => !item.checked)).toBeTruthy();
    component.toggleCheck(0);
    expect(component.checklist()[0].checked).toBeTruthy();
    component.toggleCheck(0);
    expect(component.checklist()[0].checked).toBeFalsy();
  });
});
