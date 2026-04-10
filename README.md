# Staff Management System

## Overview
This is a full-stack web application built to manage staff records. It allows users to create, view, update, and delete staff information without refreshing the page.

## Technologies Used
- Node.js
- Express.js
- PostgreSQL
- jQuery
- Bootstrap

## Features
- Add new staff
- View staff details
- Edit staff information
- Soft delete staff
- Input validation
- Duplicate prevention
- AJAX-based updates (no page reload)

## Setup Instructions

1. Clone or download the project
2. Install dependencies:
   npm install

3. Configure environment variables in `.env`:
   PORT=3000
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=innosol_db
   DB_PASSWORD=your_password
   DB_PORT=5432

4. Start the server:
   npm run dev

5. Open in browser:
   http://localhost:3000

## API Endpoints

- GET /api/staff
- GET /api/staff/:id
- POST /api/staff
- PUT /api/staff/:id
- DELETE /api/staff/:id