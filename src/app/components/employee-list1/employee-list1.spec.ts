import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeList1 } from './employee-list1';

describe('EmployeeList1', () => {
  let component: EmployeeList1;
  let fixture: ComponentFixture<EmployeeList1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeList1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeList1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
