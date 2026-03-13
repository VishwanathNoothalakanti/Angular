import { Component } from '@angular/core';
import { DataBinding } from "../data-binding/data-binding";
import { Assignment } from "../assignment/assignment";
import { Directives } from "../directives/directives";
import { Assignment1 } from "../assignment1/assignment1";
import { ProductList } from "../product-list/product-list";
import { Assignment2 } from "../assignment2/assignment2";
import { Demo } from "../demo/demo";
import { EmployeeCRUD } from "../employee-crud/employee-crud";
import { PipesDemo } from "../pipes-demo/pipes-demo";
import { Parent } from "../parent/parent";
import { EmployeeCrudData } from "../employee-crud-data/employee-crud-data";
import { EmployeeComponent } from "../employee-component/employee-component";
import { UserList } from "../user-list/user-list";
import { UserDetails } from "../user-details/user-details";
import { CommentsList } from "../comments-list/comments-list";
import { EmployeeList } from "../employee-list/employee-list";
import { ObservableDemo1 } from "../observable-demo1/observable-demo1";
import { Products } from "../products/products";
import { ObservableDemo2 } from "../../compoenents/observable-demo2/observable-demo2";
import { SubjectDemo1 } from "../subject-demo1/subject-demo1";
import { TodoAdd } from "../todo-add/todo-add";
import { TodoList } from "../todo-list/todo-list";
import { EmployeeComp } from "../employee-comp/employee-comp";
import { EmployeeList1 } from "../employee-list1/employee-list1";
import { SignalDemo1 } from "../signal-demo1/signal-demo1";
import { SignalDemo2 } from "../signal-demo2/signal-demo2";
import { SignalArraytodos } from "../signal-arraytodos/signal-arraytodos";
import { TemplateForm } from "../template-form/template-form";
import { FormsDemo1 } from "../forms-demo1/forms-demo1";
import { RegistrationForm } from "../registration-form/registration-form";
import { ModelDrivenForm } from "../model-driven-form/model-driven-form";
import { DynamicForm } from "../dynamic-form/dynamic-form";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-body',
  imports: [DataBinding, Assignment, Directives, Assignment1, ProductList, Assignment2, Demo, EmployeeCRUD, PipesDemo, Parent, EmployeeCrudData, EmployeeComponent, UserList, UserDetails, CommentsList, EmployeeList, ObservableDemo1, Products, ObservableDemo2, SubjectDemo1, TodoAdd, TodoList, EmployeeComp, EmployeeList1, SignalDemo1, SignalDemo2, SignalArraytodos, TemplateForm, FormsDemo1, RegistrationForm, ModelDrivenForm, DynamicForm, RouterOutlet],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {

}
