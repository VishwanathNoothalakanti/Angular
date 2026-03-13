import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-employee-table',
  imports: [],
  templateUrl: './employee-table.html',
  styleUrl: './employee-table.css',
  inputs: ['employees'],
  outputs : ['deleteEmployee']
})
export class EmployeeTable {

  @Output() deleteEmployee = new EventEmitter();

  employees: any = [];

  deleteEmp(id: any) {
    console.log("delete emp");
    this.deleteEmployee.emit(id);
  }

}
