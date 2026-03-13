import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registration-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './registration-form.html',
  styleUrl: './registration-form.css',
})
export class RegistrationForm {

  contact = {
    firstname: 'Virat',
    lastname: 'Kohli',
    email:'sanjay@gmail.com',
    gender:'male',
    isToc: true,
    country:'',
    message:''
  };

  submitMyForm(formDate: any) {
    console.log(formDate);
  }

}
