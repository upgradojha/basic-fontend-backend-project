# BackendProject_01

Simple full-stack post feed project.

- Backend: Node.js, Express, MongoDB, Multer, ImageKit
- Frontend: React, Vite, Tailwind CSS

## Folder Structure

- Backend
- Frontend/fontendfeed

## Prerequisites

- Node.js (LTS)
- npm
- MongoDB connection string
- ImageKit private key

## Setup Steps

1. Install backend packages:

```bash
cd ../../Backend
npm install
```

2. Create .env inside Backend:

```env
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

3. Run backend:

```bash
npm run dev
```

4. Install frontend packages:

```bash
cd ../Frontend/fontendfeed
npm install
```

5. Run frontend:

```bash
npm run dev
```

## Scripts

### Backend (inside Backend)

- npm run dev: starts server with nodemon

### Frontend (inside Frontend/fontendfeed)

- npm run dev: starts Vite dev server
- npm run build: creates production build
- npm run preview: previews production build
- npm run lint: runs ESLint

## API Endpoints

- POST /creat-post
	- Upload image and caption
	- Form fields:
		- image (file)
		- caption (text)

- GET /post
	- Get all posts

## Packages Used and Usage

### Backend Dependencies

- express: creates API server and routes
- mongoose: connects to MongoDB and handles schema/model
- multer: handles file upload from forms
- @imagekit/nodejs: uploads image file to ImageKit
- dotenv: loads env variables from .env
- cors: allows frontend to call backend APIs
- nodemon (devDependency): auto-restarts server on changes

### Frontend Dependencies

- react: UI library
- react-dom: renders React app to browser
- react-router-dom: page routing (/create-post, /feed)
- axios: HTTP requests to backend APIs
- tailwindcss: utility CSS framework
- @tailwindcss/vite: Tailwind integration with Vite
- vite (devDependency): dev server and build tool
- @vitejs/plugin-react (devDependency): React plugin for Vite
- eslint + plugins (devDependencies): linting and code quality

## Notes

- Keep backend running before testing frontend.
- Route name is currently /creat-post in backend, so frontend should call the same path.
- In create form, caption input must have name="caption" so FormData includes it.
