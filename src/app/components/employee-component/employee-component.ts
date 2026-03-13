import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-component',
  imports: [FormsModule],
  templateUrl: './employee-component.html',
  styleUrl: './employee-component.css',
})
export class EmployeeComponent {

  employees : any[] = []

  constructor(private employeeService: EmployeeService) {
 this.employees = employeeService.employees
  }

  SelectedEmployee = 'All';

  get filteringDD() {
    if(this.SelectedEmployee === 'Male Employees') {
      return this.employees.filter(t => t.gender.toLowerCase() === 'male');
    } 
    if(this.SelectedEmployee === 'Female Employees') {
      return this.employees.filter(t => t.gender.toLowerCase() === 'female');
    }
    return this.employees;
  }

}
