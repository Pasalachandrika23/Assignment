import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create database connection
const dbPath = path.join(__dirname, 'taskmanager.db');
const db = new (sqlite3.verbose()).Database(dbPath);

// Initialize database tables
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Users table
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          role TEXT NOT NULL CHECK (role IN ('manager', 'user')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tasks table
      db.run(`
        CREATE TABLE IF NOT EXISTS tasks (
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
        )
      `, (err) => {
        if (err) {
          reject(err);
        } else {
          console.log('Database initialized successfully');
          resolve();
        }
      });
    });
  });
}

// Database helper functions
const dbHelpers = {
  // User operations
  createUser: (email, hashedPassword, role) => {
    return new Promise((resolve, reject) => {
      const stmt = db.prepare('INSERT INTO users (email, password, role) VALUES (?, ?, ?)');
      stmt.run([email, hashedPassword, role], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, email, role });
        }
      });
      stmt.finalize();
    });
  },

  getUserByEmail: (email) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  },

  // Task operations
  createTask: (title, description, assigneeEmail, creatorEmail) => {
    return new Promise((resolve, reject) => {
      const stmt = db.prepare(`
        INSERT INTO tasks (title, description, assignee_email, creator_email) 
        VALUES (?, ?, ?, ?)
      `);
      stmt.run([title, description, assigneeEmail, creatorEmail], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ 
            id: this.lastID, 
            title, 
            description, 
            assignee: assigneeEmail, 
            creator: creatorEmail,
            status: 'todo'
          });
        }
      });
      stmt.finalize();
    });
  },

  getAllTasks: () => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM tasks ORDER BY created_at DESC', (err, rows) => {
        if (err) {
          reject(err);
        } else {
          // Transform to match frontend format
          const tasks = rows.map(row => ({
            id: row.id.toString(),
            title: row.title,
            description: row.description,
            assignee: row.assignee_email,
            creator: row.creator_email,
            status: row.status,
            createdAt: row.created_at,
            updatedAt: row.updated_at
          }));
          resolve(tasks);
        }
      });
    });
  },

  getTasksByAssignee: (email) => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM tasks WHERE assignee_email = ? ORDER BY created_at DESC', [email], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          const tasks = rows.map(row => ({
            id: row.id.toString(),
            title: row.title,
            description: row.description,
            assignee: row.assignee_email,
            creator: row.creator_email,
            status: row.status,
            createdAt: row.created_at,
            updatedAt: row.updated_at
          }));
          resolve(tasks);
        }
      });
    });
  },

  updateTaskStatus: (taskId, status) => {
    return new Promise((resolve, reject) => {
      const stmt = db.prepare('UPDATE tasks SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
      stmt.run([status, taskId], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
      stmt.finalize();
    });
  },

  deleteTask: (taskId) => {
    return new Promise((resolve, reject) => {
      const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
      stmt.run([taskId], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ changes: this.changes });
        }
      });
      stmt.finalize();
    });
  }
};

export {
  db,
  initializeDatabase,
  dbHelpers
};