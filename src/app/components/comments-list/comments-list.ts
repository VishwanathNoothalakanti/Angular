import { Component, inject, signal, WritableSignal } from '@angular/core';
import { CommentService } from '../../services/comment-service';
import { AppComment } from '../../models/AppComment';

@Component({
  selector: 'app-comments-list',
  imports: [],
  templateUrl: './comments-list.html',
  styleUrl: './comments-list.css',
})
export class CommentsList {

  comment_arr:WritableSignal<Comment[]> = signal([]);
  commentService = inject(CommentService);

  ngOnInit() {
    this.commentService.getAllComments().subscribe((response: Comment[]) => {
      this.comment_arr.set(response);
    })
  }


}
