import { Component } from '@angular/core';
import { Router,  RouterLink } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-aboutus',
  imports: [RouterLink],
  templateUrl: './aboutus.html',
  styleUrl: './aboutus.css',
})
export class Aboutus {

  constructor(private routerObj: Router,
              private location: Location) {}

  doSomethingAndGoToHome() {

    console.log('So Something');
    this.routerObj.navigate(['/home'])
  }

  goBack() {
    this.location.back();
  }

}
