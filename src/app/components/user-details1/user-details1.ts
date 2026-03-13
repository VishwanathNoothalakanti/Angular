import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-details1',
  imports: [],
  templateUrl: './user-details1.html',
  styleUrl: './user-details1.css',
})
export class UserDetails1 {

ActivatedRoute = inject(ActivatedRoute);

  user: any = signal({});
  httpClient = inject(HttpClient);
  activatedRoute = inject(ActivatedRoute);
  ngOnInit() {
    this.activatedRoute.params.subscribe(params => {
      this.httpClient.get(`https://jsonplaceholder.typicode.com/users/${params['id']}`).subscribe(response => {
        this.user.set(response)
      })
    })
  }

}
