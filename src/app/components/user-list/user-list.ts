import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-list',
  imports: [RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  user_api = 'https://jsonplaceholder.typicode.com/users'
  userArr:any = signal([]);

  constructor(private httpClient : HttpClient) {

  }

  ngOnInit() {
    //this.httpClient.get(this.user_api)
    this.fetchUserDataAngular()
  }

  fetchUserDataAngular() {  //returns observable 
    console.log("Fetch")
    this.httpClient.get(this.user_api).subscribe((response) => {
      console.log(response);
      this.userArr.set(response);
    })
  }

  // async fetchDataJavaScript() {
  //   // let response = await fetch(this.user_api);
  //   // let finalResponse = await response.json;
  //   // console.log(finalResponse);
  //   fetch(this.user_api).then (
  //     (response) => {
  //       response.json().then(
  //         (finalResponse ) => {
  //           console.log(finalResponse)
  //         }
  //       )
  //     }
  //   )
  // }

}
