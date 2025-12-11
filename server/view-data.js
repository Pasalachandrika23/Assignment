import { db } from './database.js';

console.log('📊 DATABASE CONTENTS\n');

// View Users
console.log('👥 USERS TABLE:');
console.log('================');
db.all('SELECT id, email, role, created_at FROM users ORDER BY id', (err, rows) => {
  if (err) {
    console.error('Error fetching users:', err);
  } else {
    if (rows.length === 0) {
      console.log('No users found.');
    } else {
      rows.forEach(user => {
        console.log(`ID: ${user.id} | Email: ${user.email} | Role: ${user.role} | Created: ${user.created_at}`);
      });
    }
  }
  
  console.log('\n📋 TASKS TABLE:');
  console.log('================');
  
  // View Tasks
  db.all('SELECT id, title, description, assignee_email, creator_email, status, created_at FROM tasks ORDER BY id', (err, rows) => {
    if (err) {
      console.error('Error fetching tasks:', err);
    } else {
      if (rows.length === 0) {
        console.log('No tasks found.');
      } else {
        rows.forEach(task => {
          console.log(`\nTask ID: ${task.id}`);
          console.log(`  Title: ${task.title}`);
          console.log(`  Description: ${task.description}`);
          console.log(`  Assignee: ${task.assignee_email}`);
          console.log(`  Creator: ${task.creator_email}`);
          console.log(`  Status: ${task.status}`);
          console.log(`  Created: ${task.created_at}`);
        });
      }
    }
    
    // Close database connection
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err);
      } else {
        console.log('\n✅ Database connection closed.');
      }
    });
  });
});