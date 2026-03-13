import { Component, inject } from '@angular/core';
import { TodoServices } from '../../services/todo-services';

@Component({
  selector: 'app-todo-add',
  imports: [],
  templateUrl: './todo-add.html',
  styleUrl: './todo-add.css',
})
export class TodoAdd {

  todoService = inject(TodoServices);

  // addNewTodo(newToDo: string) {
  //   this.todoService.addNewTodo({ value: newToDo });
  // }

}
