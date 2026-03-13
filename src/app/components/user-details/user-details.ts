import { HttpClient } from '@angular/common/http';
import { Component, signal, Output } from '@angular/core';
import { UserListServices } from '../../services/user-list-services';
import { FormsModule } from '@angular/forms';
import { EventEmitter } from '@angular/core';


@Component({
  selector: 'app-user-details',
  imports: [FormsModule],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
})
export class UserDetails {

  user: any = {
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    email: '',
    role: ''
  };

  // constructor(private userListService: UserListServices) {
  //   this.user_details = userListService.user_details_arr;
  // }

  constructor(public userListService: UserListServices) {}

  ngOnInit() {
    this.userListService.fetchUserDetails();
    //this.userListService.addUser();
    //this.userListService.deleteUsers(id: any);
  }

  addUser() {
    this.userListService.addUser(this.user).subscribe(() => {
      this.userListService.fetchUserDetails();
    })
  }

  deleteUsers(id:any) {
    this.userListService.deleteUsers(id).subscribe(() => {
      this.userListService.fetchUserDetails();
    });
  }

  updateUser(id:any, user : any) {
    this.userListService.updateUser(id, user).subscribe(() => {
      this.userListService.fetchUserDetails();
    });
  }

  editUser(selectedUser: any) {
    this.user = { selectedUser };
  }

  

  // @Output() addEmp = new EventEmitter();

  // addUser() {
  //   console.log(this.user)
  //   console.log("this is add method")
  //   this.addEmp.emit(this.user);
  // }

  // @Output() deleteUser = new EventEmitter();

  // //employees: any = [];

  // deleteUsers(id: any) {
  //   console.log("delete user");
  //   this.deleteUser.emit(id);
  // }



  // constructor(private httpClient : HttpClient) {
  
  // }

  // ngOnInit() {
  //   this.fetchUserDetails();
  // }

  // fetchUserDetails() {
  //   this.httpClient.get(this.user_details_api).subscribe((response) => {
  //     console.log(response);
  //     this.user_details_arr.set(response);
  //     console.log(response);

  //   })
  // }

}
