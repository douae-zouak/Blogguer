import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Post, Comment } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private posts: Post[] = [
    {
      id: 1,
      title: "Découvrir les merveilles du développement web moderne",
      content: "Le développement web a considérablement évolué ces dernières années...",
      excerpt: "Plongez dans l'univers fascinant des frameworks JavaScript et découvrez comment ils transforment la création d'applications web.",
      author: "Marie Dubois",
      authorAvatar: "https://i.pravatar.cc/150?img=1",
      date: new Date('2025-12-14'),
      category: "Tech",
      tags: ["JavaScript", "Angular", "Web"],
      likes: 342,
      comments: 28,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop",
      readTime: 5
    },
    {
      id: 2,
      title: "L'art de la photographie nocturne",
      content: "La photographie nocturne offre des possibilités créatives infinies...",
      excerpt: "Techniques avancées pour capturer la beauté mystérieuse de la nuit et créer des images époustouflantes.",
      author: "Lucas Martin",
      authorAvatar: "https://i.pravatar.cc/150?img=12",
      date: new Date('2025-12-13'),
      category: "Photo",
      tags: ["Photographie", "Nuit", "Technique"],
      likes: 521,
      comments: 45,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=400&fit=crop",
      readTime: 8
    },
    {
      id: 3,
      title: "Voyage culinaire à travers l'Asie",
      content: "L'Asie regorge de trésors culinaires uniques...",
      excerpt: "Des saveurs authentiques et des recettes traditionnelles qui éveilleront vos papilles.",
      author: "Sophie Chen",
      authorAvatar: "https://i.pravatar.cc/150?img=5",
      date: new Date('2025-12-12'),
      category: "Cuisine",
      tags: ["Cuisine", "Asie", "Recettes"],
      likes: 689,
      comments: 92,
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=400&fit=crop",
      readTime: 6
    }
  ];

  private postsSubject = new BehaviorSubject<Post[]>(this.posts);
  public posts$ = this.postsSubject.asObservable();

  constructor() { }

  getPosts(): Observable<Post[]> {
    return this.posts$;
  }

  getPostById(id: number): Post | undefined {
    return this.posts.find(post => post.id === id);
  }

  addPost(post: Post): void {
    post.id = Math.max(...this.posts.map(p => p.id)) + 1;
    post.date = new Date();
    this.posts.unshift(post);
    this.postsSubject.next(this.posts);
  }

  updatePost(post: Post): void {
    const index = this.posts.findIndex(p => p.id === post.id);
    if (index !== -1) {
      this.posts[index] = post;
      this.postsSubject.next(this.posts);
    }
  }

  deletePost(id: number): void {
    this.posts = this.posts.filter(post => post.id !== id);
    this.postsSubject.next(this.posts);
  }

  likePost(id: number): void {
    const post = this.posts.find(p => p.id === id);
    if (post) {
      post.likes++;
      this.postsSubject.next(this.posts);
    }
  }

  searchPosts(query: string): Post[] {
    return this.posts.filter(post =>
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
  }

  getPostsByCategory(category: string): Post[] {
    if (category === 'Tous') return this.posts;
    return this.posts.filter(post => post.category === category);
  }
}