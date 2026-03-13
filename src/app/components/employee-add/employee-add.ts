import { Component, Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-add',
  imports: [FormsModule],
  templateUrl: './employee-add.html',
  styleUrl: './employee-add.css',
  outputs:['addEmp']
})
export class EmployeeAdd {

  employee: any = {
    id: '',
    name: '',
    department:'',
    salary: ''

  };

  @Output() addEmp = new EventEmitter();

  addEmployee() {
    console.log(this.employee)
    console.log("this is add method")
    this.addEmp.emit(this.employee);
  }
  

}
