import { Component } from '@angular/core';
import { EmployeeTable } from '../employee-table/employee-table';
import { EmployeeAdd } from '../employee-add/employee-add';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-employee-crud-data',
  imports: [EmployeeTable, EmployeeAdd],
  templateUrl: './employee-crud-data.html',
  styleUrl: './employee-crud-data.css',
})
export class EmployeeCrudData {

  employees = [
    { id: 1, name: "John", department: "IT", salary: 60000 },
    { id: 2, name: "Emma", department: "HR", salary: 50000 },
    { id: 3, name: "David", department: "Finance", salary: 70000 },
    { id: 4, name: "Sophia", department: "Marketing", salary: 55000 },
    { id: 5, name: "Michael", department: "IT", salary: 72000 },
    { id: 6, name: "Olivia", department: "Operations", salary: 58000 },
    { id: 7, name: "James", department: "Sales", salary: 65000 },
    { id: 8, name: "Isabella", department: "HR", salary: 52000 },
    { id: 9, name: "William", department: "Finance", salary: 75000 },
    { id: 10, name: "Ava", department: "IT", salary: 68000 }
  ];

  //employees: any = [];

  // deleteEmployee(emp: any) {
  //   this.employees = this.employees.filter(e => e !== emp);
  // }

  // addEmployee(emp: any) {
  //   this.employees.push(emp);
  // }

  addEmployee(emp : any) {
    this.employees.push(emp)
  }

deleteEmp(id : any ) {

Swal.fire({title: 'Are you sure, you want yo delete?', showCancelButton:true}).then(confirm =>
{if(confirm.isConfirmed)
{
  this.employees = this.employees.filter(emp => emp.id != id);
}
}
)
  }

}
