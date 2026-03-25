# Basic Frontend-Backend Project

A full-stack social media feed application that lets users create posts with images and captions, and browse all posts in a feed. Built with **React** on the frontend and **Express.js + MongoDB** on the backend, with image hosting via **ImageKit**.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Installation & Setup](#installation--setup)
- [Running the Project](#running-the-project)
- [Frontend Routes](#frontend-routes)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Key Features](#key-features)
- [Architecture Overview](#architecture-overview)
- [Build for Production](#build-for-production)

---

## Project Overview

This project demonstrates a complete full-stack web application workflow:

1. A user visits the **Create Post** page and fills in a caption and uploads an image.
2. The frontend sends the form data (image + caption) to the backend REST API.
3. The backend uploads the image to **ImageKit** and stores the resulting URL along with the caption in **MongoDB**.
4. The user is redirected to the **Feed** page, where all posts are fetched from the backend and displayed.

---

## Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | JavaScript runtime |
| [Express.js v5](https://expressjs.com/) | REST API framework |
| [MongoDB](https://www.mongodb.com/) | NoSQL database |
| [Mongoose](https://mongoosejs.com/) | MongoDB ODM |
| [Multer](https://github.com/expressjs/multer) | File (image) upload handling |
| [ImageKit](https://imagekit.io/) | Cloud image storage & delivery |
| [CORS](https://github.com/expressjs/cors) | Cross-origin request support |
| [dotenv](https://github.com/motdotla/dotenv) | Environment variable management |
| [Nodemon](https://nodemon.io/) | Auto-restart server in development |

### Frontend
| Technology | Purpose |
|---|---|
| [React v19](https://react.dev/) | UI component library |
| [Vite](https://vite.dev/) | Fast development build tool |
| [React Router DOM v7](https://reactrouter.com/) | Client-side routing |
| [Axios](https://axios-http.com/) | HTTP client for API calls |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first CSS styling |
| [ESLint](https://eslint.org/) | Code quality linting |

---

## Project Structure

```
basic-fontend-backend-project/
├── .gitignore
├── README.md
│
├── Backend/                            # Express.js API server
│   ├── .gitignore
│   ├── package.json
│   ├── server.js                       # Entry point – starts the server
│   └── src/
│       ├── app.js                      # Express app, middleware & route definitions
│       ├── db/
│       │   └── db.js                   # MongoDB connection via Mongoose
│       ├── models/
│       │   └── post.models.js          # Mongoose schema & model for Posts
│       └── services/
│           └── storage.service.js      # ImageKit upload helper
│
└── Frontend/fontendfeed/               # React + Vite frontend
    ├── .gitignore
    ├── package.json
    ├── vite.config.js                  # Vite + Tailwind + React plugin config
    ├── eslint.config.js                # ESLint rules
    ├── index.html                      # HTML entry point
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    └── src/
        ├── main.jsx                    # React DOM root mount
        ├── App.jsx                     # Root component with router setup
        ├── index.css                   # Tailwind CSS base import
        ├── assets/                     # Static image assets
        └── pages/
            ├── CreatePosts.jsx         # Create post form (image + caption)
            └── Feed.jsx                # Display all posts in a feed
```

---

## Prerequisites

Make sure you have the following installed before getting started:

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or a local MongoDB instance)
- An [ImageKit](https://imagekit.io/) account for image storage

---

## Environment Variables

Create a `.env` file inside the `Backend/` directory:

```
Backend/.env
```

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key_here
```

| Variable | Description |
|---|---|
| `MONGO_URI` | Full MongoDB connection string (Atlas or local) |
| `IMAGEKIT_PRIVATE_KEY` | Private key from your ImageKit dashboard |

> **Never commit your `.env` file to version control.** It is already listed in `.gitignore`.

---

## Installation & Setup

### Backend

```bash
cd Backend
npm install
```

### Frontend

```bash
cd Frontend/fontendfeed
npm install
```

---

## Running the Project

Both the backend and frontend must be running at the same time.

### 1. Start the Backend Server

```bash
cd Backend
npm run dev
```

The server starts on **http://localhost:3000** and automatically restarts on file changes (powered by Nodemon).

Expected output:
```
Server is running on 3000
Connected to DB
```

### 2. Start the Frontend Dev Server

Open a second terminal:

```bash
cd Frontend/fontendfeed
npm run dev
```

The frontend is available at **http://localhost:5173** (default Vite port).

---

## Frontend Routes

| Route | Component | Description |
|---|---|---|
| `/create-post` | `CreatePosts.jsx` | Form to upload an image and enter a caption |
| `/feed` | `Feed.jsx` | Displays all posts fetched from the backend |

### `CreatePosts.jsx`

- Renders a form with a **file input** (image) and a **text input** (caption).
- On submit, constructs a `FormData` object and sends a `POST` request to `http://localhost:3000/creat-post` using Axios.
- On success, navigates the user to `/feed` using React Router's `useNavigate`.

### `Feed.jsx`

- On mount (`useEffect`), fetches all posts from `http://localhost:3000/post` using Axios.
- Stores the posts array in local state with `useState`.
- Renders each post as a card with the hosted image and caption.
- Shows a "Posts not found" message if no posts exist yet.

---

## API Endpoints

**Base URL**: `http://localhost:3000`

### `POST /creat-post`

Creates a new post by uploading an image to ImageKit and saving the result to MongoDB.

**Request** – `multipart/form-data`

| Field | Type | Required | Description |
|---|---|---|---|
| `image` | File | Yes | The image file to upload |
| `caption` | String | Yes | Text caption for the post |

**Success Response** – `201 Created`

```json
{
  "message": "Post created successfully",
  "posts": {
    "_id": "...",
    "image": "https://ik.imagekit.io/.../Image.jpg",
    "caption": "My caption",
    "__v": 0
  }
}
```

---

### `GET /post`

Returns all posts stored in the database.

**Request** – No body required.

**Success Response** – `200 OK`

```json
{
  "message": "Here is your Posts",
  "posts": [
    {
      "_id": "...",
      "image": "https://ik.imagekit.io/.../Image.jpg",
      "caption": "My caption",
      "__v": 0
    }
  ]
}
```

---

## Database Schema

### Posts Collection (`posts`)

Defined in `Backend/src/models/post.models.js` using Mongoose:

```js
const postSchema = new mongoose.Schema({
  image: String,    // Publicly accessible ImageKit URL
  caption: String   // User-provided caption text
})
```

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Auto-generated MongoDB document ID |
| `image` | String | URL of the uploaded image on ImageKit |
| `caption` | String | Caption text entered by the user |

---

## Key Features

- **Image Upload Pipeline**: Images are received by Multer as in-memory buffers, Base64-encoded, then uploaded to ImageKit. The returned public URL is stored in MongoDB.
- **Feed Display**: All posts are loaded from the database on page visit and rendered as responsive cards.
- **Client-Side Routing**: Navigation between the Create Post form and the Feed is handled entirely on the client with React Router — no page reloads.
- **CORS Enabled**: The backend allows cross-origin requests so the frontend (running on a different port) can communicate freely.
- **Environment-Based Config**: Sensitive credentials (database URI, ImageKit key) are loaded from a `.env` file and never hardcoded.

---

## Architecture Overview

```
Browser
  │
  ├── GET /feed        → Feed.jsx
  │     └── axios.get("http://localhost:3000/post")
  │
  └── POST /create-post → CreatePosts.jsx
        └── axios.post("http://localhost:3000/creat-post", FormData)

                            ↓
                  Express Server (port 3000)
                      ├── app.js (routes + middleware)
                      │     ├── cors()          – allow frontend origin
                      │     ├── express.json()  – parse JSON bodies
                      │     └── multer()        – parse multipart/form-data
                      │
                      ├── POST /creat-post
                      │     ├── multer → req.file.buffer
                      │     ├── storage.service.js → ImageKit upload
                      │     └── postModel.create({ image, caption })
                      │
                      └── GET /post
                            └── postModel.find()

                  MongoDB (Atlas)
                      └── posts collection
                            └── { image: String, caption: String }

                  ImageKit
                      └── Stores & serves uploaded images via CDN URL
```

---

## Build for Production

### Frontend

```bash
cd Frontend/fontendfeed
npm run build       # Outputs optimized files to Frontend/fontendfeed/dist/
npm run preview     # Serves the production build locally for verification
```

### Linting

```bash
cd Frontend/fontendfeed
npm run lint        # Run ESLint across all frontend source files
```
