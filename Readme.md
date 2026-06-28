# AI Powered Content Generator

A full-stack MERN application that generates AI-powered content using Google Gemini API. Users can register, log in, generate AI responses, save generation history, copy responses, and manage their previous generations.

---

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Logout
* Protected Routes

### AI Content Generation

* Generate content using Google Gemini API
* Prompt input
* Instant AI response
* Save generated content

### History

* View previous generations
* Delete history
* Copy generated content

### Profile

* View user information
* Logout

### UI

* Responsive Design
* React + Tailwind CSS
* Toast Notifications

---

# Tech Stack

## Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React Router DOM
* React Hot Toast
* React Icons

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcrypt
* Google Gemini API

---

# Project Structure

```
AI-Content-Generator/

│
├── client/
│
└── server/
```

---

# Installation

## 1. Clone Repository

```bash
git clone <repository-url>
```

---

## 2. Backend Setup

```bash
cd server

npm install
```

Create a `.env` file.

```
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_api_key
```

Start backend

```bash
npm run dev
```

---

## 3. Frontend Setup

```bash
cd client

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

Backend runs on

```
http://localhost:5000
```

---

# API Endpoints

## Authentication

POST

```
/api/auth/register
```

POST

```
/api/auth/login
```

POST

```
/api/auth/logout
```

GET

```
/api/auth/profile
```

---

## AI

POST

```
/api/ai/generate
```

---

## History

GET

```
/api/history
```

DELETE

```
/api/history/:id
```

---

# Environment Variables

```
PORT=

MONGODB_URI=

JWT_SECRET=

GEMINI_API_KEY=
```

---

# Screens

* Login
* Register
* Dashboard
* Profile

---

# Future Improvements

* Edit Profile
* Download Generated Content
* Dark Mode
* Search History
* Pagination

---

# Author

Sanjay

Internship Project
