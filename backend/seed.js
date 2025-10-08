require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Team = require('./models/Team');
const Submission = require('./models/Submission');

const MONGO_URI = process.env.MONGO_URI;

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Team.deleteMany({});
    await Submission.deleteMany({});
    console.log('Cleared existing data');

    // Hash password for teams
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create teams
    const teams = [
      {
        teamName: 'AdminTeam',
        members: [
          { name: 'Admin User', email: 'admin@example.com' }
        ],
        password: hashedPassword,
        isAdmin: true
      },
      {
        teamName: 'TeamAlpha',
        members: [
          { name: 'Alice Johnson', email: 'alice@teamalpha.com' },
          { name: 'Bob Smith', email: 'bob@teamalpha.com' }
        ],
        password: hashedPassword,
        isAdmin: false
      },
      {
        teamName: 'TeamBeta',
        members: [
          { name: 'Charlie Brown', email: 'charlie@teambeta.com' },
          { name: 'Diana Prince', email: 'diana@teambeta.com' }
        ],
        password: hashedPassword,
        isAdmin: false
      },
      {
        teamName: 'TeamGamma',
        members: [
          { name: 'Eve Wilson', email: 'eve@teamgamma.com' }
        ],
        password: hashedPassword,
        isAdmin: false
      }
    ];

    const createdTeams = await Team.insertMany(teams);
    console.log('Created teams:', createdTeams.map(t => t.teamName));

    // Create submissions with different statuses
    const submissions = [
      {
        team: createdTeams[0]._id, // AdminTeam
        taskTitle: 'Admin Task 1',
        files: ['uploads/sample1.pdf'],
        links: ['https://example.com/admin-task'],
        status: 'approved'
      },
      {
        team: createdTeams[1]._id, // TeamAlpha
        taskTitle: 'Alpha Project',
        files: [],
        links: ['https://github.com/teamalpha/project'],
        status: 'pending'
      },
      {
        team: createdTeams[1]._id, // TeamAlpha
        taskTitle: 'Alpha Task 2',
        files: ['uploads/alpha-task2.docx'],
        links: [],
        status: 'approved'
      },
      {
        team: createdTeams[2]._id, // TeamBeta
        taskTitle: 'Beta Challenge',
        files: ['uploads/beta-challenge.pdf'],
        links: ['https://teambeta.com/demo'],
        status: 'rejected'
      },
      {
        team: createdTeams[2]._id, // TeamBeta
        taskTitle: 'Beta Submission',
        files: [],
        links: ['https://teambeta.com/submission'],
        status: 'pending'
      },
      {
        team: createdTeams[3]._id, // TeamGamma
        taskTitle: 'Gamma Innovation',
        files: ['uploads/gamma-innovation.txt'],
        links: [],
        status: 'approved'
      }
    ];

    await Submission.insertMany(submissions);
    console.log('Created submissions with various statuses');

    console.log('Database seeded successfully!');
    console.log('Admin team: AdminTeam (password: password123)');
    console.log('Other teams: TeamAlpha, TeamBeta, TeamGamma (password: password123)');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

seedDatabase();