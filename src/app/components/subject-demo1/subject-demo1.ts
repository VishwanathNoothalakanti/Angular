import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-subject-demo1',
  imports: [],
  templateUrl: './subject-demo1.html',
  styleUrl: './subject-demo1.css',
})
export class SubjectDemo1 {

  ngOnInit() {
    this.subject_demo();
    this.behaviourSubject_demo();
    this.replaySubject();
    this.AsyncSubject();
  
  }

  behaviourSubject_demo() {

    let carSubject = new Subject();
    carSubject.next('Tata');

    carSubject.subscribe((value) => console.log('Subscribe -1', value));
    carSubject.next('Honda');

    carSubject.subscribe((value) => console.log('Subscribe -2', value));
    carSubject.next('Maruti');

  }

  subject_demo(){

    let carSubject = new Subject();
    carSubject.next('Tata');

    carSubject.subscribe((value) => console.log('Subscribe -1', value));
    carSubject.next('Honda');

    carSubject.subscribe((value) => console.log('Subscribe -2', value));
    carSubject.next('Maruti');
  }

  replaySubject() {

  }

  AsyncSubject() {}
}
