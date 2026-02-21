import { db, initializeDatabase } from './database.js';

async function clearDatabase() {
  try {
    console.log('🗑️  Clearing database...\n');

    // Delete all tasks first (due to foreign key constraints)
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM tasks', (err) => {
        if (err) {
          reject(err);
        } else {
          console.log('✓ Deleted all tasks');
          resolve();
        }
      });
    });

    // Delete all users
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM users', (err) => {
        if (err) {
          reject(err);
        } else {
          console.log('✓ Deleted all users');
          resolve();
        }
      });
    });

    // Reset auto-increment counters
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM sqlite_sequence WHERE name="tasks"', (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });

    await new Promise((resolve, reject) => {
      db.run('DELETE FROM sqlite_sequence WHERE name="users"', (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });

    console.log('✓ Reset ID counters\n');
    console.log('🎉 Database cleared successfully!\n');
    console.log('Run "npm run seed" to add demo data again.');

  } catch (error) {
    console.error('❌ Error clearing database:', error);
  } finally {
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err);
      }
      process.exit(0);
    });
  }
}

// Initialize and clear
initializeDatabase().then(() => {
  clearDatabase();
});