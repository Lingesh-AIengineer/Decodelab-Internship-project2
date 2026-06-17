/**
 * ==========================================================
 * Student Management API
 * DecodeLabs Full Stack Internship - Project 2
 * ==========================================================
 *
 * Features:
 * - Node.js + Express.js backend (no frontend)
 * - In-memory array as data store (no database)
 * - RESTful CRUD endpoints with API versioning (/api/v1)
 * - CORS middleware for cross-origin support
 * - dotenv for environment variable management
 * - Root (GET /) and Health Check (GET /health) endpoints
 * - Input validation & centralized error handling
 * - Proper HTTP status codes (200, 201, 400, 404, 500)
 */

// ==========================================
// DEPENDENCIES
// ==========================================
const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Load .env variables into process.env

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// MIDDLEWARES
// ==========================================

// Enable CORS for all incoming origins
app.use(cors());

// Parse incoming request bodies as JSON
app.use(express.json());

// Request logger – prints every request to the terminal
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}]  ${req.method}  ${req.url}`);
    next();
});

// ==========================================
// IN-MEMORY DATABASE (Array)
// ==========================================

// Pre-seeded student records for immediate testing
let students = [
    { id: 1, name: 'Alice Johnson', department: 'Computer Science', age: 20 },
    { id: 2, name: 'Bob Smith', department: 'Mechanical Engineering', age: 22 },
    { id: 3, name: 'Charlie Davis', department: 'Information Technology', age: 21 }
];

// Auto-incrementing ID counter
let nextId = 4;

// ==========================================
// VALIDATION HELPER
// ==========================================

/**
 * Validates a student request body.
 * @param   {Object}   data - req.body
 * @returns {string[]}       Array of error messages (empty = valid)
 */
function validateStudent(data) {
    const errors = [];
    const { name, department, age } = data;

    // name: required, non-empty string
    if (name === undefined || name === null || name === '') {
        errors.push('Name is required.');
    } else if (typeof name !== 'string' || name.trim() === '') {
        errors.push('Name must be a non-empty string.');
    }

    // department: required, non-empty string
    if (department === undefined || department === null || department === '') {
        errors.push('Department is required.');
    } else if (typeof department !== 'string' || department.trim() === '') {
        errors.push('Department must be a non-empty string.');
    }

    // age: required, positive integer
    if (age === undefined || age === null) {
        errors.push('Age is required.');
    } else {
        const n = Number(age);
        if (isNaN(n)) errors.push('Age must be a number.');
        else if (n <= 0) errors.push('Age must be a positive number.');
        else if (!Number.isInteger(n)) errors.push('Age must be a whole number.');
    }

    return errors;
}

// ==========================================
// ROOT ENDPOINT
// GET /
// ==========================================
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Student Management API is running.'
    });
});

// ==========================================
// HEALTH CHECK ENDPOINT
// GET /health
// ==========================================
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        server: 'Running'
    });
});

// ==========================================
// STUDENT ROUTE HANDLER FUNCTIONS
// Shared by both /students and /api/v1/students
// ==========================================

// GET all students – 200 OK
function getAllStudents(req, res, next) {
    try {
        res.status(200).json(students);
    } catch (err) {
        next(err);
    }
}

// GET one student by ID – 200 OK | 400 | 404
function getStudentById(req, res, next) {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            return res.status(400).json({
                error: 'Bad Request',
                message: 'Student ID must be a valid integer.'
            });
        }
        const student = students.find(s => s.id === id);
        if (!student) {
            return res.status(404).json({
                error: 'Not Found',
                message: `Student with ID ${id} was not found.`
            });
        }
        res.status(200).json(student);
    } catch (err) {
        next(err);
    }
}

// POST create student – 201 Created | 400
function createStudent(req, res, next) {
    try {
        const errors = validateStudent(req.body);
        if (errors.length > 0) {
            return res.status(400).json({
                error: 'Bad Request',
                message: 'Validation failed.',
                errors
            });
        }
        const { name, department, age } = req.body;
        const newStudent = {
            id: nextId++,
            name: name.trim(),
            department: department.trim(),
            age: parseInt(age, 10)
        };
        students.push(newStudent);
        res.status(201).json(newStudent);
    } catch (err) {
        next(err);
    }
}

// PUT update student – 200 OK | 400 | 404
function updateStudent(req, res, next) {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            return res.status(400).json({
                error: 'Bad Request',
                message: 'Student ID must be a valid integer.'
            });
        }
        const idx = students.findIndex(s => s.id === id);
        if (idx === -1) {
            return res.status(404).json({
                error: 'Not Found',
                message: `Student with ID ${id} was not found.`
            });
        }
        const errors = validateStudent(req.body);
        if (errors.length > 0) {
            return res.status(400).json({
                error: 'Bad Request',
                message: 'Validation failed.',
                errors
            });
        }
        const { name, department, age } = req.body;
        students[idx] = {
            id,
            name: name.trim(),
            department: department.trim(),
            age: parseInt(age, 10)
        };
        res.status(200).json(students[idx]);
    } catch (err) {
        next(err);
    }
}

// DELETE student – 200 OK | 400 | 404
function deleteStudent(req, res, next) {
    try {
        const id = parseInt(req.params.id, 10);
        if (isNaN(id)) {
            return res.status(400).json({
                error: 'Bad Request',
                message: 'Student ID must be a valid integer.'
            });
        }
        const idx = students.findIndex(s => s.id === id);
        if (idx === -1) {
            return res.status(404).json({
                error: 'Not Found',
                message: `Student with ID ${id} was not found.`
            });
        }
        const [deleted] = students.splice(idx, 1);
        res.status(200).json({
            message: `Student with ID ${id} was successfully deleted.`,
            deletedStudent: deleted
        });
    } catch (err) {
        next(err);
    }
}

// ==========================================
// UNVERSIONED ROUTES  /students
// ==========================================
app.get('/students', getAllStudents);
app.get('/students/:id', getStudentById);
app.post('/students', createStudent);
app.put('/students/:id', updateStudent);
app.delete('/students/:id', deleteStudent);

// ==========================================
// VERSIONED ROUTES  /api/v1/students
// ==========================================
const v1 = express.Router();
v1.get('/', getAllStudents);
v1.get('/:id', getStudentById);
v1.post('/', createStudent);
v1.put('/:id', updateStudent);
v1.delete('/:id', deleteStudent);

app.use('/api/v1/students', v1);

// ==========================================
// 404 – ROUTE NOT FOUND
// ==========================================
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.method} ${req.url} does not exist on this server.`
    });
});

// ==========================================
// CENTRALISED ERROR HANDLER (500)
// ==========================================
// Must have 4 parameters for Express to treat it as error middleware
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
    console.error('Server Error:', err.stack);
    res.status(500).json({
        error: 'Internal Server Error',
        message: 'An unexpected error occurred.',
        details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
    console.log('====================================================');
    console.log(' Student Management API  -  DecodeLabs Project 2');
    console.log('====================================================');
    console.log(` Root      : http://localhost:${PORT}/`);
    console.log(` Health    : http://localhost:${PORT}/health`);
    console.log(` Students  : http://localhost:${PORT}/students`);
    console.log(` Versioned : http://localhost:${PORT}/api/v1/students`);
    console.log(` Env       : ${process.env.NODE_ENV || 'development'}`);
    console.log('====================================================');
    console.log(' Press Ctrl+C to stop the server.');
    console.log('====================================================');
});
