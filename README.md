# Course Enrollment Management System – REST API

A secure REST API for managing courses and student enrollments, built using **Node.js, Express.js, MongoDB, Mongoose, and JWT Authentication**.

The application supports two user roles: Admin and Student. Admins can manage courses, while students can browse courses, enroll in courses, and manage their own enrollment records.

## Features

### 1. Authentication & Authorization
- User registration with bcrypt password hashing.
- User login with JWT authentication.
- Access token and refresh token generation.
- Refresh token rotation and reuse detection.
- Protected routes using authentication middleware.
- Role-based access control (Admin and Student).

### 2. User Management
- Register new student accounts.
- Login with email and password.
- Update own profile.
- Update password securely.

### 3. Course Management
- Admin can create courses.
- Admin can update courses.
- Admin can delete courses.
- Admin and students can view courses.
- View individual course details.

### 4. Student Enrollment
- Students can enroll in courses.
- Prevent duplicate enrollments.
- View personal enrollment history.
- Update enrollment status.
- Course details retrieved using Mongoose populate.

### 5. Advanced Course Queries
- Search courses by title.
- Filter courses by instructor.
- Filter courses by tags.
- Sort courses by selected fields.
- Pagination with page and limit parameters.

### 6. Security
- Password hashing with bcryptjs.
- JWT access and refresh tokens.
- Refresh token hashing using SHA-256.
- Protected API routes.
- Role-based authorization.
- Input validation and error handling.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| dotenv | Environment configuration |
| Postman | API testing |
| Git | Version control |

## Project Structure

```text
course-enrollment-api/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   ├── Enrollment.js
│   │   └── RefreshToken.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   └── enrollmentController.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   └── enrollmentRoutes.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   │
│   ├── utils/
│   │   └── tokenUtils.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB
- Postman

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd course-enrollment-api
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Configure environment variables

Create a `.env` file in the project root.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_access_token_secret

JWT_REFRESH_SECRET=your_refresh_token_secret
```

Replace the example values with your actual MongoDB connection string and secure JWT secrets.

Generate secure JWT secrets using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Generate a separate secret for access and refresh tokens.

### Step 4: Start the server

Development mode:

```bash
npm run dev
```

Production-style start:

```bash
npm start
```

Expected output:

```text
MongoDB connected successfully
Server running on port 5000
```

### Step 5: Test the API

Open Postman and use:

```text
http://localhost:5000
```

Check the root endpoint to verify that the server is running.

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register user | Public |
| POST | `/api/auth/login` | User login | Public |
| POST | `/api/auth/refresh` | Refresh tokens | Refresh token |
| PUT | `/api/auth/profile` | Update own profile | Authenticated |

### Course Management

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/courses` | Create course | Admin |
| GET | `/api/courses` | Get all courses | Admin, Student |
| GET | `/api/courses/:id` | Get course by ID | Admin, Student |
| PUT | `/api/courses/:id` | Update course | Admin |
| DELETE | `/api/courses/:id` | Delete course | Admin |

### Enrollment Management

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/enrollments` | Enroll in course | Student |
| GET | `/api/enrollments/my-enrollments` | View own enrollments | Student |
| PATCH | `/api/enrollments/:id/status` | Update enrollment status | Student |

## Advanced Course Queries

The course listing endpoint supports search, filtering, sorting, and pagination.

Examples:

**Search courses**

```http
GET /api/courses?search=node
```

**Filter by instructor**

```http
GET /api/courses?instructor=John
```

**Filter by tag**

```http
GET /api/courses?tag=JavaScript
```

**Sort courses**

```http
GET /api/courses?sort=duration&order=asc
```

**Pagination**

```http
GET /api/courses?page=1&limit=10
```

**Combine queries**

```http
GET /api/courses?search=node&tag=JavaScript&sort=duration&order=asc&page=1&limit=5
```

## Authentication

Protected endpoints require an access token.

Add the following header to authenticated requests:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The access token is short-lived, while the refresh token is used to obtain a new token pair.

## User Roles

### Admin
- Manage courses.
- View courses.
- Update own profile.

### Student
- Browse courses.
- Search and filter courses.
- Enroll in courses.
- View own enrollments.
- Update enrollment status.
- Update own profile.

Public registration assigns the student role by default. Admin accounts must be provisioned separately.

## HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Duplicate resource |
| 500 | Internal server error |

## Git Workflow

The project uses Git for version control.

Example commit:

```bash
git add .
git commit -m "feat: implement course management"
```

## Future Improvements

- Centralized error handling.
- Comprehensive request validation.
- Helmet security headers.
- CORS configuration.
- Rate limiting.
- MongoDB transaction-based refresh token rotation.
- Automated testing.
- API documentation using Swagger.

## Author

Developed as a backend REST API project to demonstrate Node.js, Express.js, MongoDB, JWT authentication, MVC architecture, and role-based access control.
