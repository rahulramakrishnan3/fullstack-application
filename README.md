# Fullstack Application

A Node.js and Express API for user and administrator accounts and course management. Course images are uploaded to Cloudinary, and application data is stored in MongoDB.

> **Project scope:** The repository currently contains the API server. The `client/` directory does not yet contain a frontend application.

## Features

- User registration and login with hashed passwords and JWT cookies
- Administrator registration, login, and logout
- Administrator-only course creation
- Course listing and course details
- Course image uploads to Cloudinary
- MongoDB persistence through Mongoose

## Technology

- Node.js and Express
- MongoDB and Mongoose
- JSON Web Tokens and bcrypt
- Multer and Cloudinary

## Project structure

```text
server/
  config/          Cloudinary configuration
  controllers/     Request handlers
  middleWares/     Admin authentication and image upload
  Models/          MongoDB models
  routers/         API route definitions
  utilites/        Token, image, and password helpers
  index.js         Server entry point
```

## Getting started

### Requirements

- Node.js and npm
- A MongoDB instance
- A Cloudinary account for course image uploads

### Install dependencies

```bash
cd server
npm install
```

### Configure environment

Create a `server/.env` file with the following variables. Replace the example values with your own configuration; do not commit credentials.

```env
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/fullstack_application
JWT_SECRET_KEY=replace_with_a_long_random_secret
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET_KEY=your_cloudinary_api_secret
```

### Run the API

```bash
npm run dev
```

The server listens on the port configured by `PORT`. API routes are mounted under `/api/v1`.

## API reference

All request and response bodies use JSON unless an endpoint accepts a file upload. Authentication tokens are set as HTTP cookies.

| Method | Endpoint | Description | Request |
| --- | --- | --- | --- |
| `POST` | `/api/v1/users/create` | Register a user | JSON: `name`, `email`, `phone`, `password`, `cPassword` |
| `POST` | `/api/v1/users/login` | Log in a user | JSON: `email`, `password` |
| `POST` | `/api/v1/admin/create` | Register an administrator | JSON: `email`, `password` |
| `POST` | `/api/v1/admin/login` | Log in an administrator | JSON: `email`, `password` |
| `POST` | `/api/v1/admin/logout` | Log out an administrator | Clears the `admin_token` cookie |
| `POST` | `/api/v1/course/create` | Create a course (administrator only) | Multipart form: `title`, `description`, `price`, `duration`, and `image` |
| `POST` | `/api/v1/course/listcourses` | List courses | No request body required |
| `GET` | `/api/v1/course/details/:courseId` | Get a course by its MongoDB ID | Path parameter: `courseId` |

Successful user authentication sets a `token` cookie. Administrator authentication sets an `admin_token` cookie, which is required to create courses. JWTs expire after three days.
