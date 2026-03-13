import { Injectable, signal, Output } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EventEmitter } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserListServices {
  
  user_details_api = 'http://localhost:3000/users/';
  user_details_arr:any = signal([]);
  isLoading=signal(false);
  constructor(private httpClient : HttpClient) {}

  fetchUserDetails() {
    this.isLoading.set(true);
    this.httpClient.get(this.user_details_api).subscribe((response) => {
      console.log(response);
      this.user_details_arr.set(response);
      console.log(response);
    })
  }

  addUser(user:any) {
    return this.httpClient.post(this.user_details_api, user);
  }

  deleteUsers(id: any) {
   let url = this.user_details_api + "/" + id;
   return this.httpClient.delete(url);
  }

  updateUser(id: any, user:any) {
    let userUp = this.httpClient.put(`${this.user_details_api}/${id}`, user);
    return userUp;
  }
}
