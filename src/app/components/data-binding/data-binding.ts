import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  userName: String = "Nakul";
  img_url : String = 'https://m.media-amazon.com/images/S/pv-target-images/10b1f0b6fcfd1589b3fda77c9bd2c0c6489f13442b2b275270f906fdc0e300e1._SX1080_FMjpg_.jpg';
  flag : boolean = true;
  message: string = '';
  selectedState: string = '';
  count: number = 0;
  tempCelsius = 100;
  myFontSize = 12;

  num1: number = 10;
  num2: number = 20;

  addToCart() {
    alert('Your Item is Added To the cart!!!')
  }

  performSearch(event : any) {
    console.log(event.target.value);
  }

  addResult: number = 0;
  addition(a: any, b: any) {
    this.addResult = +a + +b;
  }

}

