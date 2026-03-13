import { Component } from '@angular/core';
import Swal from 'sweetalert2';	
@Component({
  selector: 'app-employee-crud',
  imports: [],
  templateUrl: './employee-crud.html',
  styleUrl: './employee-crud.css',
})
export class EmployeeCRUD {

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

  deleteEmployee(emp:any) {

    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this employee?",
      icon: "warning",
      timer:5000,
      draggable: true,
      showCancelButton: true });


    // if (confirmDelete) {
    //   this.employees = this.employees.filter(emp => emp.id !== id);
    // }

  // openAlert(emp: any) {

  //   Swal.fire({
  //     title: "Are you sure?",
  //     text: "You want to delete this employee?",
  //     icon: "warning",
  //     timer:5000,
  //     draggable: true,
  //     showCancelButton: true });

    // }).then((result) => {
    //   if(result.isConfirmed) {
    //     Swal.fire(
    //       'Deleted!',
    //       'Your file has been deleted!'
    //     ) 
    //   } else if (result.isDenied) {
    //     Swal.fire('Changes are not saved!')
    //   }
    // })

  }

}
