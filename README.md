# Student Management API
### DecodeLabs Full Stack Internship – Project 2

A clean, beginner-friendly **RESTful Backend API** built with **Node.js** and **Express.js**.  
Stores data in an in-memory array (no database needed), supports full CRUD operations,  
input validation, CORS, environment variables, API versioning, and centralized error handling.

---

## Project Overview

This API allows you to manage student records with **Create, Read, Update, and Delete** operations.  
Every endpoint returns structured JSON and uses correct HTTP status codes.

---

## Features

| Feature | Detail |
|---|---|
| **Framework** | Node.js + Express.js |
| **Data Store** | In-memory JavaScript array |
| **CORS** | Enabled via the `cors` package |
| **Env Variables** | Managed via `dotenv` + `.env` file |
| **API Versioning** | `/api/v1/students` alongside `/students` |
| **Root Endpoint** | `GET /` – confirms server is live |
| **Health Check** | `GET /health` – returns server status |
| **Validation** | name, department (required) · age (positive integer) |
| **Error Handling** | 400, 404, 500 with descriptive JSON messages |
| **Dev Mode** | `nodemon` auto-restarts on code changes |

---

## Folder Structure

```text
project 2/
├── .env              ← Environment variables (PORT, NODE_ENV)
├── package.json      ← Scripts, dependencies
├── server.js         ← Full API source code
└── README.md         ← This documentation
```

---

## Dependencies

| Package | Version | Purpose |
|---|---|---|
| `express` | ^4.19.2 | HTTP server & routing |
| `cors` | ^2.8.5 | Allow cross-origin requests |
| `dotenv` | ^16.4.5 | Load `.env` variables at startup |
| `nodemon` *(dev)* | ^3.1.0 | Auto-restart on file changes |

---

## Installation

```bash
# 1. Navigate to the project folder
cd "project 2"

# 2. Install all dependencies
npm install
```

---

## Running the Server

```bash
# Development mode (auto-restarts on code changes)
npm run dev

# Production mode (standard Node.js start)
npm start
```

Once started, you will see:
```
====================================================
 Student Management API  –  DecodeLabs Project 2
====================================================
 Base URL  : http://localhost:3000
 Versioned : http://localhost:3000/api/v1/students
 Health    : http://localhost:3000/health
 Env       : development
====================================================
```

---

## Environment Variables (`.env`)

```env
PORT=3000
NODE_ENV=development
```

Change `PORT` to use a different port.  
Set `NODE_ENV=production` to hide detailed server error messages in responses.

---

## API Documentation Table

| Method | Endpoint | Also Available At | Description | Success | Error |
|---|---|---|---|---|---|
| GET | `/` | – | Confirm server is live | 200 | – |
| GET | `/health` | – | Server health status | 200 | – |
| GET | `/students` | `/api/v1/students` | Get all students | 200 | – |
| GET | `/students/:id` | `/api/v1/students/:id` | Get student by ID | 200 | 404 |
| POST | `/students` | `/api/v1/students` | Create new student | 201 | 400 |
| PUT | `/students/:id` | `/api/v1/students/:id` | Update student by ID | 200 | 400, 404 |
| DELETE | `/students/:id` | `/api/v1/students/:id` | Delete student by ID | 200 | 404 |

---

## Sample Requests & Responses

### GET `/`
```json
{
  "message": "Student Management API is running."
}
```

### GET `/health`
```json
{
  "status": "OK",
  "server": "Running"
}
```

### GET `/students` → 200 OK
```json
[
  { "id": 1, "name": "Alice Johnson",  "department": "Computer Science",      "age": 20 },
  { "id": 2, "name": "Bob Smith",      "department": "Mechanical Engineering", "age": 22 },
  { "id": 3, "name": "Charlie Davis",  "department": "Information Technology", "age": 21 }
]
```

### GET `/students/1` → 200 OK
```json
{ "id": 1, "name": "Alice Johnson", "department": "Computer Science", "age": 20 }
```

### GET `/students/999` → 404 Not Found
```json
{ "error": "Not Found", "message": "Student with ID 999 was not found." }
```

### POST `/students` → 201 Created
**Request body:**
```json
{ "name": "David Miller", "department": "Electrical Engineering", "age": 23 }
```
**Response:**
```json
{ "id": 4, "name": "David Miller", "department": "Electrical Engineering", "age": 23 }
```

### POST `/students` (missing name) → 400 Bad Request
**Request body:**
```json
{ "department": "Physics", "age": 19 }
```
**Response:**
```json
{
  "error": "Bad Request",
  "message": "Validation failed.",
  "errors": [ "Name is required." ]
}
```

### PUT `/students/1` → 200 OK
**Request body:**
```json
{ "name": "Alice Smith", "department": "Data Science", "age": 21 }
```
**Response:**
```json
{ "id": 1, "name": "Alice Smith", "department": "Data Science", "age": 21 }
```

### DELETE `/students/3` → 200 OK
```json
{
  "message": "Student with ID 3 was successfully deleted.",
  "deletedStudent": { "id": 3, "name": "Charlie Davis", "department": "Information Technology", "age": 21 }
}
```

---

## Postman Testing Documentation

### Setup
1. Download and open [Postman](https://www.postman.com/downloads/).
2. Make sure the server is running (`npm run dev`).
3. Create a new **Collection** called `Student Management API`.

---

### Test 1 – Root Endpoint
| Field | Value |
|---|---|
| Method | GET |
| URL | `http://localhost:3000/` |
| Expected Status | 200 OK |
| Expected Body | `{ "message": "Student Management API is running." }` |

### Test 2 – Health Check
| Field | Value |
|---|---|
| Method | GET |
| URL | `http://localhost:3000/health` |
| Expected Status | 200 OK |
| Expected Body | `{ "status": "OK", "server": "Running" }` |

### Test 3 – Get All Students
| Field | Value |
|---|---|
| Method | GET |
| URL | `http://localhost:3000/students` |
| Expected Status | 200 OK |

### Test 4 – Get Single Student (Valid ID)
| Field | Value |
|---|---|
| Method | GET |
| URL | `http://localhost:3000/students/1` |
| Expected Status | 200 OK |

### Test 5 – Get Single Student (Invalid ID)
| Field | Value |
|---|---|
| Method | GET |
| URL | `http://localhost:3000/students/999` |
| Expected Status | 404 Not Found |

### Test 6 – Create Student (Valid)
| Field | Value |
|---|---|
| Method | POST |
| URL | `http://localhost:3000/students` |
| Body (raw JSON) | `{ "name": "Sarah Connor", "department": "Cybernetics", "age": 19 }` |
| Expected Status | 201 Created |

### Test 7 – Create Student (Missing name)
| Field | Value |
|---|---|
| Method | POST |
| URL | `http://localhost:3000/students` |
| Body (raw JSON) | `{ "department": "Physics", "age": 19 }` |
| Expected Status | 400 Bad Request |

### Test 8 – Create Student (Negative age)
| Field | Value |
|---|---|
| Method | POST |
| URL | `http://localhost:3000/students` |
| Body (raw JSON) | `{ "name": "Eve", "department": "Arts", "age": -3 }` |
| Expected Status | 400 Bad Request |

### Test 9 – Create Student (All fields missing)
| Field | Value |
|---|---|
| Method | POST |
| URL | `http://localhost:3000/students` |
| Body (raw JSON) | `{}` |
| Expected Status | 400 Bad Request |
| Expected errors | name, department, and age all flagged |

### Test 10 – Update Student (Valid)
| Field | Value |
|---|---|
| Method | PUT |
| URL | `http://localhost:3000/students/1` |
| Body (raw JSON) | `{ "name": "Alice Smith", "department": "Data Science", "age": 21 }` |
| Expected Status | 200 OK |

### Test 11 – Update Student (Invalid ID)
| Field | Value |
|---|---|
| Method | PUT |
| URL | `http://localhost:3000/students/999` |
| Body (raw JSON) | `{ "name": "Ghost", "department": "Void", "age": 25 }` |
| Expected Status | 404 Not Found |

### Test 12 – Delete Student (Valid)
| Field | Value |
|---|---|
| Method | DELETE |
| URL | `http://localhost:3000/students/3` |
| Expected Status | 200 OK |

### Test 13 – Delete Student (Already Deleted / Not Found)
| Field | Value |
|---|---|
| Method | DELETE |
| URL | `http://localhost:3000/students/3` |
| Expected Status | 404 Not Found |

### Test 14 – API Versioned Endpoint
| Field | Value |
|---|---|
| Method | GET |
| URL | `http://localhost:3000/api/v1/students` |
| Expected Status | 200 OK |

### Test 15 – Non-Existent Route
| Field | Value |
|---|---|
| Method | GET |
| URL | `http://localhost:3000/unknown-route` |
| Expected Status | 404 Not Found |

---

## Internship Evaluation Demonstration Guide

Follow these steps in order during your evaluation session:

1. **Show folder structure** – Open the project folder and explain each file's purpose.
2. **Start the server** – Run `npm run dev` and show the startup output in the terminal.
3. **Root endpoint** – Open a browser or Postman, navigate to `http://localhost:3000/` and show the live confirmation message.
4. **Health check** – Navigate to `http://localhost:3000/health`.
5. **Get all students** – Navigate to `http://localhost:3000/students` to show pre-seeded data.
6. **Create a student** – Use Postman to `POST` a new student with valid JSON. Show the `201 Created` response.
7. **Validation demo** – Send a `POST` with missing `name` and negative `age`. Show the `400 Bad Request` response with error messages.
8. **Get by ID** – Do `GET /students/1` (show success) then `GET /students/999` (show 404).
9. **Update a student** – `PUT /students/1` with new data. Show the updated record.
10. **Delete a student** – `DELETE /students/3`. Then `DELETE /students/3` again to show 404.
11. **API Versioning** – Run `GET /api/v1/students` and show it returns the same data.
12. **Code walkthrough** – Walk through `server.js` top to bottom, explaining middleware, validation, routes, and error handling.

---

## Suggested Future Improvements

| Improvement | Description |
|---|---|
| **MongoDB Integration** | Replace in-memory array with a persistent MongoDB database using `mongoose` |
| **JWT Authentication** | Protect endpoints with JSON Web Token login system using `jsonwebtoken` |
| **User Login System** | Add `POST /auth/register` and `POST /auth/login` endpoints |
| **Pagination** | Support `?page=1&limit=10` query parameters on `GET /students` |
| **Search & Filtering** | Support `?name=Alice` or `?department=CS` query parameters |
| **Input Sanitization** | Add `express-validator` for deeper validation and XSS protection |
| **Rate Limiting** | Prevent API abuse using `express-rate-limit` |
| **Logging** | Add structured logging with `morgan` or `winston` |
| **Testing Suite** | Write automated tests with `jest` + `supertest` |
| **Docker Support** | Containerize the app with a `Dockerfile` and `docker-compose.yml` |
#   D e c o d e l a b - I n t e r n s h i p - p r o j e c t 2  
 