import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogService } from '../../services/blog';
import { Post } from '../../models/post';

@Component({
  selector: 'app-post-detail',
  imports: [CommonModule],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.css',
})
export class PostDetail implements OnInit {
  post: Post | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.blogService.posts$.subscribe(posts => {
      this.post = posts.find(p => p.id === id) || null;
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  onLike(): void {
    if (this.post) {
      this.blogService.likePost(this.post.id);
    }
  }
}
