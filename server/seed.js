import bcrypt from 'bcryptjs';
import { initializeDatabase, dbHelpers } from './database.js';

async function seedDatabase() {
  try {
    console.log('Initializing database...');
    await initializeDatabase();

    console.log('Seeding database with initial data...');

    // Create manager user
    const managerPassword = await bcrypt.hash('manager123', 10);
    try {
      await dbHelpers.createUser('manager@example.com', managerPassword, 'manager');
      console.log('✓ Created manager user: manager@example.com (password: manager123)');
    } catch (error) {
      if (error.message.includes('UNIQUE constraint failed')) {
        console.log('- Manager user already exists');
      } else {
        throw error;
      }
    }

    // Create test users
    const users = [
      { email: 'alice@example.com', password: 'alice123', role: 'user' },
      { email: 'bob@example.com', password: 'bob123', role: 'user' },
      { email: 'charlie@example.com', password: 'charlie123', role: 'user' }
    ];

    for (const user of users) {
      try {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        await dbHelpers.createUser(user.email, hashedPassword, user.role);
        console.log(`✓ Created user: ${user.email} (password: ${user.password})`);
      } catch (error) {
        if (error.message.includes('UNIQUE constraint failed')) {
          console.log(`- User ${user.email} already exists`);
        } else {
          throw error;
        }
      }
    }

    // Create sample tasks
    const tasks = [
      {
        title: 'Setup project environment',
        description: 'Install dependencies and configure development environment',
        assignee: 'alice@example.com',
        creator: 'manager@example.com'
      },
      {
        title: 'Design user interface',
        description: 'Create wireframes and mockups for the main dashboard',
        assignee: 'bob@example.com',
        creator: 'manager@example.com'
      },
      {
        title: 'Implement authentication',
        description: 'Add login and registration functionality',
        assignee: 'charlie@example.com',
        creator: 'manager@example.com'
      }
    ];

    for (const task of tasks) {
      try {
        await dbHelpers.createTask(
          task.title,
          task.description,
          task.assignee,
          task.creator
        );
        console.log(`✓ Created task: "${task.title}" assigned to ${task.assignee}`);
      } catch (error) {
        console.log(`- Error creating task "${task.title}":`, error.message);
      }
    }

    console.log('\n🎉 Database seeded successfully!');
    console.log('\nTest accounts:');
    console.log('Manager: manager@example.com / manager123');
    console.log('Users: alice@example.com / alice123');
    console.log('       bob@example.com / bob123');
    console.log('       charlie@example.com / charlie123');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    process.exit(0);
  }
}

seedDatabase();