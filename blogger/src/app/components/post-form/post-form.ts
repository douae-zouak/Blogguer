import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Post } from '../../models/post';

@Component({
  selector: 'app-post-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './post-form.html',
  styleUrl: './post-form.css',
})
export class PostForm {
  @Output() formSubmit = new EventEmitter<Partial<Post>>();
  @Output() cancel = new EventEmitter<void>();

  private fb = inject(FormBuilder);

  postForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    excerpt: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(150)]],
    content: ['', [Validators.required, Validators.minLength(20)]],
    image: ['https://images.unsplash.com/photo-1499750310159-5254f4cc1555?w=800&h=400&fit=crop', [Validators.required]],
    category: ['Tech', Validators.required]
  });

  categories = ['Tech', 'Photo', 'Cuisine', 'Voyage', 'Lifestyle', 'Art', 'Musique'];

  onSubmit(): void {
    if (this.postForm.valid) {
      this.formSubmit.emit(this.postForm.value);
    } else {
      this.postForm.markAllAsTouched();
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
