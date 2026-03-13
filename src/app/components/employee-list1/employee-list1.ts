import { Component, OnInit } from '@angular/core';
import { Employee } from '../../services/employee';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list1',
  imports: [CommonModule],
  templateUrl: './employee-list1.html',
  styleUrl: './employee-list1.css',
})
export class EmployeeList1 implements OnInit{

  employees$!: Observable<any>;

  constructor(private empService : Employee) {}

  ngOnInit() {
    this.employees$ = this.empService.employeeObs;
  }

  deleteEmployee(id : number) {
    this.empService.clearEmployee(id);
  }


}
