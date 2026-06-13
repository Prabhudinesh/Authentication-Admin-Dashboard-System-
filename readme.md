# MERN Authentication & Authorization System

A production-ready full-stack web application built with the MERN stack, featuring secure JWT-based authentication, role-based access control, protected routes, and a comprehensive admin dashboard.

## Overview

This application demonstrates modern full-stack development practices by implementing secure authentication workflows, scalable REST APIs, and a responsive user experience. The system supports both User and Admin roles, ensuring controlled access to resources and administrative functionalities.

## Key Features

* Secure JWT Authentication & Authorization
* Role-Based Access Control (RBAC)
* Password Encryption using bcrypt
* Protected Client and Server Routes
* User Registration & Login
* Contact Inquiry Management
* Admin Dashboard for User Administration
* RESTful API Architecture
* Responsive and Modern UI
* MongoDB Atlas Cloud Database Integration

## Technology Stack

### Frontend

* React.js
* React Router
* Axios

### Backend

* Node.js
* Express.js
* JWT (JSON Web Tokens)
* bcrypt.js

### Database

* MongoDB Atlas
* Mongoose ODM

## Architecture

The application follows a client-server architecture:

* **Frontend:** Handles user interactions, routing, and API consumption.
* **Backend:** Manages authentication, authorization, business logic, and API endpoints.
* **Database:** Stores user accounts, contact submissions, and application data securely.

## Security Implementations

* JWT-based session management
* Password hashing with bcrypt
* Role-based authorization middleware
* Protected API endpoints
* Environment variable configuration
* Secure authentication workflow

## Getting Started

### Clone the Repository

```bash
git clone <repository-url>
cd project-name
```

### Install Dependencies

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

### Configure Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Run the Application

```bash
# Backend
npm run server

# Frontend
npm run dev
```

## Future Enhancements

* Email Verification
* Password Reset Functionality
* Google OAuth Authentication
* User Profile Management
* Activity Logging & Analytics
* Docker Deployment

