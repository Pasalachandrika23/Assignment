# Database Setup Complete

## ✅ What's Been Implemented

### 1. Database Schema
- **Users table**: Stores user credentials and roles (manager/user)
- **Tasks table**: Stores task details with relationships to users

### 2. Backend API Server
- **Express.js server** running on port 5000
- **SQLite database** for data persistence
- **JWT authentication** with bcrypt password hashing
- **CORS enabled** for frontend communication

### 3. Frontend Integration
- **API service layer** (`src/services/api.js`) for database communication
- **Updated components** to use database instead of localStorage
- **Error handling** and loading states
- **Registration system** for new users

### 4. Database Operations

#### User Management
- User registration with password hashing
- Secure login with JWT tokens
- Role-based access control (manager vs user)

#### Task Management
- **Managers can**:
  - View all tasks in the system
  - Create new tasks and assign to users
  - Delete tasks
- **Users can**:
  - View only their assigned tasks
  - Update task status (todo → in-progress → completed)

## 🚀 How to Run

### Start Both Servers
```bash
npm run dev:full
```

### Or Start Separately
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend  
npm run dev
```

## 🔗 Access Points
- **Frontend**: http://localhost:5174
- **Backend API**: http://localhost:5000
- **Database file**: `server/taskmanager.db`

## 👥 Test Accounts
- **Manager**: manager@example.com / manager123
- **Users**: 
  - alice@example.com / alice123
  - bob@example.com / bob123
  - charlie@example.com / charlie123

## 📊 Database Tables

### Users Table Structure
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('manager', 'user')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table Structure
```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  assignee_email TEXT NOT NULL,
  creator_email TEXT NOT NULL,
  status TEXT DEFAULT 'todo' CHECK (status IN ('todo', 'in-progress', 'completed')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (assignee_email) REFERENCES users(email),
  FOREIGN KEY (creator_email) REFERENCES users(email)
);
```

## 🔄 Data Flow

1. **User Registration/Login** → JWT token stored in localStorage
2. **Task Creation** (Manager) → POST to `/api/tasks` → Stored in database
3. **Task Viewing** → GET from `/api/tasks` → Filtered by role
4. **Task Updates** → PUT to `/api/tasks/:id/status` → Database updated
5. **Task Deletion** (Manager) → DELETE from `/api/tasks/:id` → Removed from database

## 🛡️ Security Features
- Password hashing with bcryptjs
- JWT token authentication
- Role-based access control
- Input validation and sanitization
- CORS protection

Your task management system now has a complete database backend with proper user authentication and task persistence!