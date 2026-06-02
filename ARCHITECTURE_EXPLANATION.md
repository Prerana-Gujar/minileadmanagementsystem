# Architecture Explanation

## Project Architecture

The application follows a client-server architecture.

Frontend:

* React.js
* Bootstrap
* Axios

Backend:

* Node.js
* Express.js

Database:

* PostgreSQL

Flow:

Frontend → REST API → PostgreSQL Database

---

# Folder Structure

## Backend

backend/
├── src/
│ ├── controllers/
│ ├── routes/
│ ├── middleware/
│ ├── config/

## Frontend

frontend/
├── src/
│ ├── pages/
│ ├── services/
│ ├── routes/
│ ├── components/

---

# Authentication Flow

1. User logs in
2. JWT token generated
3. Token stored in localStorage
4. Protected routes validate token
5. Authorized APIs accessed

---

# Database Design Decisions

* Separate users and leads tables
* Activity logs used for audit tracking
* Foreign key relations maintained logically

---

# Lead Assignment Logic

Round Robin assignment is implemented.

Each lead is automatically assigned to available agents sequentially.

---

# Scalability Considerations

* REST API architecture
* Modular folder structure
* Separate frontend/backend
* Pagination for large datasets

---

# Challenges Faced

* PostgreSQL setup
* JWT authentication
* React routing
* API integration

---

# Future Improvements

* Docker support
* Swagger API documentation
* Redis caching
* WebSocket live updates
* Deployment on cloud
