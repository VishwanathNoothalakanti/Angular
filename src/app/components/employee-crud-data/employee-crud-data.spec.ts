import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeCrudData } from './employee-crud-data';

describe('EmployeeCrudData', () => {
  let component: EmployeeCrudData;
  let fixture: ComponentFixture<EmployeeCrudData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeCrudData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeCrudData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
