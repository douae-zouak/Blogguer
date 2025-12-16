import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PostCard } from '../../components/post-card/post-card';
import { PostForm } from '../../components/post-form/post-form';
import { BlogService } from '../../services/blog';
import { Post } from '../../models/post';
import { HeaderComponent } from '../../components/header/header';

@Component({
  selector: 'app-home',
  imports: [CommonModule, HeaderComponent, PostCard, PostForm],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  posts: Post[] = [];
  filteredPosts: Post[] = [];
  categories = ['Tous', 'Tech', 'Photo', 'Cuisine', 'Voyage', 'Lifestyle'];
  selectedCategory = 'Tous';
  currentView = 'home';

  constructor(private blogService: BlogService, private router: Router) { }

  ngOnInit(): void {
    this.blogService.posts$.subscribe(posts => {
      this.posts = posts;
      this.filteredPosts = posts;
    });
  }

  onSearch(query: string): void {
    if (query.trim() === '') {
      this.filteredPosts = this.posts;
    } else {
      this.filteredPosts = this.blogService.searchPosts(query);
    }
  }

  onViewChange(view: string): void {
    console.log('View changed to:', view);
    this.currentView = view;
  }

  onLikePost(postId: number): void {
    this.blogService.likePost(postId);
  }

  onViewDetails(postId: number): void {
    this.router.navigate(['/post', postId]);
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.filteredPosts = this.blogService.getPostsByCategory(category);
  }

  onPostSubmit(postData: Partial<Post>): void {
    // Cast partial post to Post, service will handle ID/Date
    this.blogService.addPost(postData as Post);
    this.currentView = 'home';
  }

  onCancelPost(): void {
    this.currentView = 'home';
  }
}
