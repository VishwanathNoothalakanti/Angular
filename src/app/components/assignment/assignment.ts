import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { count } from 'console';


@Component({
  selector: 'app-assignment',
  imports: [FormsModule],
  templateUrl: './assignment.html',
  styleUrl: './assignment.css',
})
export class Assignment {
  flag: boolean = true;

message: String = '';

//----------------------------------------

selectedState : String = '';

saveState(event:any) {
console.log(event.target.value);

  this.selectedState = event.target.value;
}

//------------------------------------------

name: String = "nakul"

captureValue : String = ''
password : boolean = false;

captureInput(event: any) {
console.log(event.target.value);

const capturedInput = event.target.value;

this.captureValue = btoa(capturedInput);
console.log(this.captureValue);
}

Toggle() {
  this.password = !this.password;
}

//------------------------------------

//counter

count : number = 0;

increment() {
  this.count++;
}

decrement() {
  this.count--;
}

reset() {
  this.count = 0;
}
//---------------------------------
//Arithmatic Dropdown

firstNumber1: number = 0;
secondNumber2 : number = 0;
result: number = 0; 
operator: String = '';

firstNumber(event: any){
this.firstNumber1 = Number(event.target.value);
console.log(this.firstNumber1);
}

secondNumber(event: any) {
this.secondNumber2 = Number(event.target.value)
console.log(this.secondNumber2)
}

calculate() {

if (this.operator === '+') {
 this.result = this.firstNumber1 + this.secondNumber2;
} else if (this.operator === '-') {
  this.result = this.firstNumber1 - this.secondNumber2;
} else if (this.operator === '*') {
  this.result = this.firstNumber1 * this.secondNumber2;
} else {
  this.result = this.firstNumber1 / this.secondNumber2;
}

}

//dropdownColor

selectedColor : String = '';

dropdown(event: any) {
console.log(event.target.value);
this.selectedColor = event.target.value;
}

//FontSize
//size : number = 0;
size : number = 15;
name1 : String = "nakul";

increase() {
  this.size++;
}

decrease() {
  this.size--;
}

//Celsius

celsius : number = 0;

reset1() {
  this.celsius = 0;
}
}

