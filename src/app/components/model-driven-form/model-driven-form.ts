import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-model-driven-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './model-driven-form.html',
  styleUrl: './model-driven-form.css',
})
export class ModelDrivenForm {

  registerForm:any;
  minAllowed = 5;

  constructor() {
    this.registerForm = new FormGroup({
      firstName: new FormControl('Nakul', [Validators.required, Validators.minLength(5)]),
      lastName: new FormControl('Noo', [Validators.required, Validators.minLength(5)]),
      email: new FormControl('naku@gmail.com'),
      address : new FormGroup({
        street: new FormControl('Cold Spring'),
        city: new FormControl('RockyHill'),
        pincode: new FormControl('06067')
      }),
    }, {updateOn: 'blur'},)
  }

  submitMyForm(FormData:any) {
console.log(FormData);
  }

  updateFormData() {
    this.registerForm.patchValue({firstName : 'Rohit'})
  }

}
