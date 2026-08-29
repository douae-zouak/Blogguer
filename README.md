# 📝 Blogguer

A modern full-stack blogging platform built with **Angular** and **Spring Boot**, providing a secure and scalable environment for creating, managing, and interacting with blog content.

## Overview

**Blogguer** is a full-stack web application designed to provide users with a complete blogging experience.

The application follows a decoupled architecture:

- **Frontend:** Angular
- **Backend:** Spring Boot
- **Database:** MySQL / PostgreSQL
- **Authentication:** Spring Security + JWT + OAuth2
- **Styling:** Tailwind CSS

The project was developed to apply modern software engineering concepts including REST APIs, authentication and authorization, ORM, frontend-backend integration, and secure application design.

---

## ✨ Features

### Authentication & Authorization

- User registration and authentication
- Secure login
- JWT-based authentication
- OAuth2 client integration
- Protected routes and resources
- Role-based access control

### Blog Management

- Create blog posts
- View published posts
- Update posts
- Delete posts
- Manage blog content

### Content Management

- Structured blog content
- User-specific content management
- Backend validation
- Persistent data storage

### Modern User Interface

- Responsive Angular interface
- Component-based architecture
- Tailwind CSS styling
- Client-side routing
- Server-side rendering (SSR)

---

## 🏗️ Architecture

The application follows a **client-server architecture**:

```text
                    ┌──────────────────────┐
                    │       Angular        │
                    │      Frontend        │
                    │                      │
                    │  TypeScript          │
                    │  Angular 19          │
                    │  Tailwind CSS        │
                    └──────────┬───────────┘
                               │
                         HTTP / REST API
                               │
                               ▼
                    ┌──────────────────────┐
                    │     Spring Boot      │
                    │       Backend        │
                    │                      │
                    │  REST Controllers    │
                    │  Services            │
                    │  Spring Data JPA     │
                    │  Spring Security     │
                    │  JWT / OAuth2        │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │      Database        │
                    │                      │
                    │   MySQL / PostgreSQL │
                    └──────────────────────┘
