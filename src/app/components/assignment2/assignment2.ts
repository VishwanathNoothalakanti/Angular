import { Component } from '@angular/core';
import { NgStyle, NgClass } from '@angular/common';

@Component({
  selector: 'app-assignment2',
  imports: [NgStyle, NgClass],
  templateUrl: './assignment2.html',
  styleUrl: './assignment2.css',
})
export class Assignment2 {

  cartItems = [
	  { id: 1, name: 'Wireless Headphones', price: 2499, qty: 1},
	  { id: 2, name: 'Smart Watch', price: 4999, qty: 2 },
	  { id: 3, name: 'Bluetooth Speaker', price: 1999, qty: 1 },
	  { id: 4, name: 'Power Bank', price: 1299, qty: 3 }
	];
cartItem: any;

count : number = 1;

increment(cartItems: any) {
  cartItems.qty++;
}

decrement(cartItems: any) {
  if(cartItems.qty > 1) {
   cartItems.qty--;
  }
}

getTotalPrice() {
let total = 0;
for(let item of this.cartItems) {
total = total + item.price * item.qty;
}  
return total;

}


employees = [
  { id: 1, name: 'Amit Sharma', role: 'Manager', salary: 85000, status: 'Active', gender: 'male' },
  { id: 2, name: 'Priya Verma', role: 'Developer', salary: 65000, status: 'Active', gender: 'female' },
  { id: 3, name: 'Rahul Mehta', role: 'Tester', salary: 38000, status: 'Inactive', gender: 'male' },
  { id: 4, name: 'Sneha Iyer', role: 'Developer', salary: 42000, status: 'Inactive', gender: 'female' },
  { id: 5, name: 'Karan Singh', role: 'Manager', salary: 52000, status: 'Active', gender: 'male' },
  { id: 6, name: 'Neha Gupta', role: 'Tester', salary: 72000, status: 'Active', gender: 'female' }
];


}
