import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Post } from '../../models/post';

@Component({
  selector: 'app-post-card',
  imports: [CommonModule],
  templateUrl: './post-card.html',
  styleUrl: './post-card.css',
})
export class PostCard {
  @Input() post!: Post;
  @Output() like = new EventEmitter<number>();
  @Output() viewDetails = new EventEmitter<number>();

  onLike(): void {
    this.like.emit(this.post.id);
  }

  onViewDetails(): void {
    this.viewDetails.emit(this.post.id);
  }

}
