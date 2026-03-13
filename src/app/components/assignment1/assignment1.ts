import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-assignment1',
  imports: [FormsModule],
  templateUrl: './assignment1.html',
  styleUrl: './assignment1.css',
})
export class Assignment1 {

  tasks = [
	  { id: 1, title: 'Complete Angular assignment', completed: false },
	  { id: 2, title: 'Review pull requests', completed: true },
	  { id: 3, title: 'Prepare project report', completed: false },
	  { id: 4, title: 'Attend team meeting', completed: true },
	  { id: 5, title: 'Update documentation', completed: false },
	];

  //clickEvent: boolean = true;
//value : boolean = false;

filter = 'All';

get filteringDD() {
  if(this.filter === 'Completed') {
    return this.tasks.filter(t => t.completed)
  } 
  if(this.filter === 'Pending') {
    return this.tasks.filter(t => !t.completed)
  }
  return this.tasks;
}

}
