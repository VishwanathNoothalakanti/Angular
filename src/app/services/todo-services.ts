import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo } from '../components/signal-arraytodos/signal-arraytodos';

@Injectable({
  providedIn: 'root',
})
export class TodoServices {

  //private todoSubject = new BehaviorSubject<Todo[]>(initialTodos); // writeable
  //readonly todoObs = this.todoSubject.asObservable(); // readonly, only subscribe

  //private todoArr: Todo[] = this.todoSubject.value;
  private nextId = 4;


  private employees = new BehaviorSubject<any[]>([]);
  employees1 = this.employees.asObservable();

  addEmployee(emp: any){
    const addingEmployees = this.employees.value;
    this.employees.next([...addingEmployees, emp]);
  }

  // addNewTodo(item: any) {
  //   item.id = this.nextId++;
  //   this.todoArr.push(item);
  //   this.todoSubject.next([...this.todoArr]);
  // }
  
}
