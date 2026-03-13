import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RemainingPipe } from '../../custom-pipes/remaining-pipe';
import { OrdinalPipe } from '../../custom-pipes/ordinal-pipe';
import { RomanPipe } from '../../custom-pipes/roman-pipe';
import { AgePipe } from '../../custom-pipes/age-pipe';
import { SalutationPipe } from '../../custom-pipes/salutation-pipe';
import { SearchBoxPipe } from '../../custom-pipes/search-box-pipe';
import { MysortPipe } from '../../custom-pipes/mysort-pipe';

@Component({
  selector: 'app-pipes-demo',
  imports: [CommonModule, 
            FormsModule, 
            RemainingPipe, 
            OrdinalPipe, 
            RomanPipe, 
            AgePipe, 
            SalutationPipe,
            SearchBoxPipe,
          MysortPipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {

  userName: string = 'SaChin tEnDulKAr';

  sal: number = 5000;

  salary:number = 10000;

dateObj = new Date();

user = {name:'Sanjay', age:50, add:'bangalore',role:'trainer'};

msg:string='Hello';

cars = ['Tata', 'Honda', 'Maruti', 'Hyunda', 'Mahindra']

num : number = 21;
age: any;

searchText : any ="";

 employees = [
  {
    id: 1,
    name: 'John Doe',
    gender: 'Male',
    age: 28,
    department: 'IT',
    salary: 60000,
    joinDate: '2022-03-15'
  },
  {
    id: 2,
    name: 'Jane Rose',
    gender: 'Female',
    age: 32,
    department: 'HR',
    salary: 55000,
    joinDate: '2021-07-10'
  },
  {
    id: 3,
    name: 'Michael Johnson',
    gender: 'Male',
    age: 26,
    department: 'Finance',
    salary: 50000,
    joinDate: '2023-01-05'
  }
];

arr:any = [20,50,10,40,30];

}
