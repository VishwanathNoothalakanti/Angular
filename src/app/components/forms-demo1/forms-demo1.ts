import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-forms-demo1',
  imports: [FormsModule],
  templateUrl: './forms-demo1.html',
  styleUrl: './forms-demo1.css',
})
export class FormsDemo1 {

  name = '';
  age = null;

}
