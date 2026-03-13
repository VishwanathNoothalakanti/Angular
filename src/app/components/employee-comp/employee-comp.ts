import { Component } from '@angular/core';
import { Employee } from '../../services/employee';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-comp',
  imports: [FormsModule],
  templateUrl: './employee-comp.html',
  styleUrl: './employee-comp.css',
})
export class EmployeeComp {
name = '' ;
department = '';

  constructor(private emp : Employee) {}

  addEmployee(name:String, department:String) {

    this.emp.addNewEmp({
      id:0,
      name:name,
      department:department
    });

  }

}
