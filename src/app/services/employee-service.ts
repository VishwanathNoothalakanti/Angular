import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService { 

  employees = [
    { id: 1, name: "John", gender: "male", department: "IT", salary: 60000 },
    { id: 2, name: "Emma", gender: "female", department: "HR", salary: 50000 },
    { id: 3, name: "David",gender: "male",  department: "Finance", salary: 70000 },
    { id: 4, name: "Sophia",gender: "female",  department: "Marketing", salary: 55000 },
    { id: 5, name: "Michael",gender: "male", department: "IT", salary: 72000 },
    { id: 6, name: "Olivia", gender: "female", department: "Operations", salary: 58000 },
    { id: 7, name: "James",gender: "Male",  department: "Sales", salary: 65000 },
    { id: 8, name: "Isabella", gender: "female", department: "HR", salary: 52000 },
    { id: 9, name: "William", gender: "Male", department: "Finance", salary: 75000 },
    { id: 10, name: "Ava", gender: "female", department: "IT", salary: 68000 }
  ];
  
  getAllEmployees() {
 console.log("printed.")
 return this.employees;
  }

  getMaleEmployees() {
  return this.employees.filter(ME => ME.gender === 'male');
  }
  
  getFemaleEmployees() {
  return this.employees.filter(FME => FME.gender === 'female');
  }

}
