import { Component } from '@angular/core';

@Component({
  selector: 'app-child1',
  imports: [],
  templateUrl: './child1.html',
  styleUrl: './child1.css',
  inputs:['a']
})
export class Child1 {
a:any;

userName: any;
  num: Number;
  user:any;


constructor() {
  console.log("child1 constructor")
  this.a = 10;
  this.num = 0;
}
// ngOnInit() {
//   console.log('child1 ngOnInit');
// }
// ngOnChanges() {
//   console.log('child1 ngOnChanges');
// }
// ngDoCheck() {
//   console.log('child1 ngDoCheck');
// }
// ngAfterContentInit() {
//   console.log('child1 ngAfterContentInit');
// }
// ngAfterContentChecked() {
//   console.log('child1 ngAfterContentChecked')
// }
// ngAfterViewInit() {
//   console.log('child1 ngAfterViewInit');
// }
// ngAfterViewChecked() {
//   console.log('child1 ngAfterViewChecked');
// }
// ngOnDestroy() {
//   console.log('child1 ngOnDestory');
// }
// increment() {
//   this.num++;
// }

}
