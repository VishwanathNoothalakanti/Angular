import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormsDemo1 } from './forms-demo1';

describe('FormsDemo1', () => {
  let component: FormsDemo1;
  let fixture: ComponentFixture<FormsDemo1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsDemo1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormsDemo1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
