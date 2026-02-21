# Task Management System

A full-stack task management application with React frontend and Node.js/Express backend using SQLite database.

## Features

- **User Authentication**: Secure login/registration with JWT tokens
- **Role-based Access**: Manager and User roles with different permissions
- **Task Management**: Create, view, update, and delete tasks
- **Real-time Updates**: Database-backed task persistence
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS

## Database Schema

### Users Table
- `id` (INTEGER PRIMARY KEY)
- `email` (TEXT UNIQUE)
- `password` (TEXT - hashed)
- `role` (TEXT - 'manager' or 'user')
- `created_at` (DATETIME)

### Tasks Table
- `id` (INTEGER PRIMARY KEY)
- `title` (TEXT)
- `description` (TEXT)
- `assignee_email` (TEXT - foreign key to users.email)
- `creator_email` (TEXT - foreign key to users.email)
- `status` (TEXT - 'todo', 'in-progress', 'completed')
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Initialize and Seed Database
```bash
npm run seed
```

This creates the SQLite database with sample users and tasks:
- **Manager**: manager@example.com / manager123
- **Users**: 
  - alice@example.com / alice123
  - bob@example.com / bob123
  - charlie@example.com / charlie123

### 3. Start the Application

<<<<<<< HEAD
#### Option : Start both frontend and backend 
=======
#### Start both frontend and backend 
>>>>>>> 5cbff5b (Updated project files after optimization)
```bash
# Terminal 1 - Backend server
npm run server

# Terminal 2 - Frontend development server
npm run dev
```

### 4. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - Get tasks (all for managers, assigned for users)
- `POST /api/tasks` - Create task (managers only)
- `PUT /api/tasks/:id/status` - Update task status
- `DELETE /api/tasks/:id` - Delete task (managers only)

## Usage

### For Managers
1. Login with manager credentials
2. View all tasks in the system
3. Create new tasks and assign to users
4. Delete tasks as needed

### For Users
1. Login with user credentials
2. View tasks assigned to you
3. Update task status (todo → in-progress → completed)

## Technology Stack

- **Frontend**: React 19, React Router, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **Authentication**: JWT tokens, bcryptjs for password hashing
- **Build Tool**: Vite

## Development

The application uses:
- JWT tokens for authentication (stored in localStorage)
- SQLite database file: `server/taskmanager.db`
- CORS enabled for frontend-backend communication
- Password hashing with bcryptjs
- Input validation and error handling

<<<<<<< HEAD
## Demo video
=======

# Demo video

>>>>>>> 5cbff5b (Updated project files after optimization)
https://drive.google.com/file/d/18m0wIsG-vj4O3NjsDf4zETfdujrfSYP6/view?usp=sharing
