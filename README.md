# Mini Lead Management System

## Project Overview

Mini Lead Management System is a full-stack application developed using React.js, Node.js, Express.js, and PostgreSQL.

The system provides lead management features including authentication, role-based authorization, lead creation, auto lead assignment, dashboard analytics, pagination, search, filtering, and sorting.

---

# Tech Stack

## Frontend

* React.js
* Bootstrap
* Axios
* React Router DOM

## Backend

* Node.js
* Express.js
* JWT Authentication
* bcrypt

## Database

* PostgreSQL

---

# Features

## Authentication

* Register
* Login
* JWT Authentication
* Protected Routes

## Role Management

* Admin
* Manager
* Agent

## Lead Management

* Create Lead
* View Leads
* Delete Lead
* Auto Assignment
* Activity Logs

## Table Features

* Search
* Pagination
* Filtering
* Sorting

## Dashboard

* Total Leads
* New Leads
* Closed Leads

---

# Folder Structure

## Backend

backend/
├── src/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── routes/
│ ├── services/
│ └── utils/

## Frontend

frontend/
├── src/
│ ├── components/
│ ├── pages/
│ ├── routes/
│ ├── services/
│ └── context/

---

# Environment Variables

Create .env inside backend folder:

PORT=5000

JWT_SECRET=mysecretkey

DB_USER=postgres
DB_HOST=localhost
DB_NAME=lead_management
DB_PASSWORD=yourpassword
DB_PORT=5432

---

# Database Setup

Create PostgreSQL database:

lead_management

Create tables:

* users
* leads
* activity_logs

---

# Backend Setup

cd backend

npm install

npm run dev

Backend runs on:
http://localhost:5000

---

# Frontend Setup

cd frontend

npm install

npm run dev

Frontend runs on:
http://localhost:5173

---

# API Endpoints

## Authentication

POST /api/auth/register

POST /api/auth/login

## Leads

POST /api/leads

GET /api/leads

PUT /api/leads/:id

DELETE /api/leads/:id

GET /api/leads/stats/dashboard

---

# Lead Assignment Logic

Round Robin lead assignment is implemented.

Each lead is automatically assigned to available agents sequentially.

---

# Future Improvements

* Docker
* Swagger
* Redis
* WebSocket updates
* Deployment

---

# Author

Prerana Gujar
