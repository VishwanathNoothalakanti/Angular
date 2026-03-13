import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Todo {
  id: number;
  title: string;
  isCompleted: boolean;
}

@Component({
  selector: 'app-signal-arraytodos',
  imports: [CommonModule],
  templateUrl: './signal-arraytodos.html',
  styleUrl: './signal-arraytodos.css',
})
export class SignalArraytodos {

  todos = signal<Todo[]>([
    { id: 1, title: 'Learn Angular Signals', isCompleted: false },
    { id: 2, title: 'Practice RxJS', isCompleted: true },
    { id: 3, title: 'Build Todo App', isCompleted: false }
  ]);

  completedToDos = computed(() =>
    this.todos().filter(todo => todo.isCompleted)
  );

  remainingToDos = computed(() =>
    this.todos().filter(todo => !todo.isCompleted)
  );

  toggleTodo(id: number) {
    this.todos.update(todos =>
      todos.map(todo =>
        todo.id === id
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo
      )
    );
  }

  deleteTodo(id: number) {
    this.todos.update(todos =>
      todos.filter(todo => todo.id !== id)
    );
  }

}
