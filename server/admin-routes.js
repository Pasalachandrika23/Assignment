import { dbHelpers } from './database.js';

// Admin routes for viewing database contents
export function addAdminRoutes(app) {
  
  // Get all users (admin only)
  app.get('/api/admin/users', async (req, res) => {
    try {
      const users = await new Promise((resolve, reject) => {
        const { db } = await import('./database.js');
        db.all('SELECT id, email, role, created_at FROM users ORDER BY id', (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });
      
      res.json({ users });
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  });

  // Get all tasks (admin only)
  app.get('/api/admin/tasks', async (req, res) => {
    try {
      const tasks = await dbHelpers.getAllTasks();
      res.json({ tasks });
    } catch (error) {
      console.error('Error fetching tasks:', error);
      res.status(500).json({ error: 'Failed to fetch tasks' });
    }
  });

  // Database stats
  app.get('/api/admin/stats', async (req, res) => {
    try {
      const { db } = await import('./database.js');
      
      const userCount = await new Promise((resolve, reject) => {
        db.get('SELECT COUNT(*) as count FROM users', (err, row) => {
          if (err) reject(err);
          else resolve(row.count);
        });
      });

      const taskCount = await new Promise((resolve, reject) => {
        db.get('SELECT COUNT(*) as count FROM tasks', (err, row) => {
          if (err) reject(err);
          else resolve(row.count);
        });
      });

      const tasksByStatus = await new Promise((resolve, reject) => {
        db.all('SELECT status, COUNT(*) as count FROM tasks GROUP BY status', (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });

      res.json({
        stats: {
          totalUsers: userCount,
          totalTasks: taskCount,
          tasksByStatus
        }
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      res.status(500).json({ error: 'Failed to fetch stats' });
    }
  });
}