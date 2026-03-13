import { Component } from '@angular/core';
import productData from './product-data';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons'; 
import {NgxPaginationModule} from 'ngx-pagination';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import Snackbar from 'awesome-snackbar';
import { Textonly } from "../../directives/textonly";
import { Zoomin } from '../../directives/zoomin';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [FontAwesomeModule,
    NgxPaginationModule,
    FormsModule, Textonly,
    Zoomin,
    RouterLink
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
productArr = productData;
categorySet: any = new Set();
faStar = faStar;
p: number = 1;

constructor() {
  this.categorySet.add('All')
  this.categorySet.add('Kids Clothing')

  productData.forEach(product => {
    this.categorySet.add(product.category);
  })
}

categoryChanged(event: any) {
const selectedCategory = event.target.value;
if(selectedCategory == 'All') {
  this.productArr = productData;
} else {
this.productArr = productData.filter(product => product.category == selectedCategory);
}}

searchCategory(event:any) {
  let searchedategory = event.target.value.toLowerCase();
if(searchedategory == '') {
this.productArr = productData;
} else {
  this.productArr = productData.filter(product => product.title.toLowerCase().includes(searchedategory));
}
}

openSnackBar() {
  new Snackbar('Helloooo, Good Morning',
    { position: 'top-center', theme: 'light', timeout: 5000, actionText: 'X' }
  );
}

sortByPrice(event:any) {
let order = event.target.value;

if(order == 'asc') {
  this.productArr = productData.sort((a,b) => a.price - b.price);
} else if(order == 'desc'){
  this.productArr = productData.sort((a,b) => b.price - a.price);
}

}

openAlert() {
  Swal.fire('Good job!', 'You clicked the button!', 'success');
}

}

