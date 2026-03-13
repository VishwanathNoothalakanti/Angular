import { Component, ViewChild } from '@angular/core';
import { Child1 } from "../child1/child1";
import { Child2 } from "../child2/child2";
import { HttpClient } from '@angular/common/http';
import { Demo } from "../demo/demo";

@Component({
  selector: 'app-parent',
  imports: [Child1, Child2, Demo],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  a: number;
  num: number;
  flag = true;

  parentUserRole = ''
  receiveData(userRole: string) {
    this.parentUserRole = userRole;
  }

  user = {
    name: 'pavan',
    skills: ['Angular', 'Java']
  }
  @ViewChild('myInputBox') myInputBox: any;

  // a = 10;
  // num: any;
  constructor(private httpClient:HttpClient) {   //Dependency Injection
    console.log("Parent constructor")
    this.a = 10;
    this.num = 10;
  }

  // ngOnInit() {
  //   console.log('Parent ngOnInit');
  // }
  // ngOnChanges() {
  //   console.log('Parent ngOnChanges');
  // }
  // ngDoCheck() {
  //   console.log('Parent ngDoCheck');
  // }
  // ngAfterContentInit() {
  //   console.log('Parent ngAfterContentInit');
  // }
  // ngAfterContentChecked() {
  //   console.log('Parent ngAfterContentChecked')
  // }
  // ngAfterViewInit() {
  //   console.log('Parent ngAfterViewInit');
  // }
  // ngAfterViewChecked() {
  //   console.log('Parent ngAfterViewChecked');
  // }
  // ngOnDestroy() {
  //   console.log('Parent ngOnDestory');
  // }
  // increment() {
  //   this.num++;
  // }

}
