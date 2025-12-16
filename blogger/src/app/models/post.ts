export interface Post {
    id: number;
    title: string;
    content: string;
    excerpt: string;
    author: string;
    authorAvatar?: string;
    date: Date;
    category: string;
    tags: string[];
    likes: number;
    comments: number;
    image: string;
    readTime?: number;
  }


  export interface Comment {
    id: number;
    postId: number;
    author: string;
    content: string;
    date: Date;
    avatar?: string;
  }
