import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {

  user = {
    firstName: 'Virat',
    lastName: 'Kohli',
    email:'sanjay@gmail.com'
  };

  submitMyForm(formDate: any) {
    console.log(formDate);
  }

}
