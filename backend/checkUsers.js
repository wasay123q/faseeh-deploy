require('dotenv').config({ path: './.env' });
const mongoose = require('mongoose');
const User = require('./models/User');

const checkDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
    console.log('Connecting to:', mongoUri ? 'MongoDB (URI found)' : 'ERROR: No MONGODB_URI in .env');
    
    if (!mongoUri) {
      throw new Error('MONGODB_URI not found in environment variables');
    }
    
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB Connected\n');

    // Find all users
    const users = await User.find().select('+password');
    console.log(`📊 Total Users: ${users.length}\n`);

    // Group by email to find duplicates
    const emailMap = {};
    users.forEach(user => {
      if (!emailMap[user.email]) {
        emailMap[user.email] = [];
      }
      emailMap[user.email].push(user);
    });

    // Display all users
    console.log('👥 All Users:');
    console.log('='.repeat(80));
    users.forEach((user, index) => {
      console.log(`\n${index + 1}. User ID: ${user._id}`);
      console.log(`   Username: ${user.username}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Password Hash: ${user.password.substring(0, 20)}...`);
      console.log(`   Created: ${user.createdAt}`);
    });

    // Check for duplicates
    console.log('\n\n🔍 Checking for Duplicate Emails:');
    console.log('='.repeat(80));
    
    let hasDuplicates = false;
    Object.keys(emailMap).forEach(email => {
      if (emailMap[email].length > 1) {
        hasDuplicates = true;
        console.log(`\n⚠️  DUPLICATE FOUND for email: ${email}`);
        emailMap[email].forEach((user, idx) => {
          console.log(`   ${idx + 1}. ID: ${user._id}, Username: ${user.username}`);
        });
      }
    });

    if (!hasDuplicates) {
      console.log('\n✅ No duplicate emails found!');
    }

    // Check for the specific user
    console.log('\n\n🔎 Checking for faseehj11@gmail.com:');
    console.log('='.repeat(80));
    const faseehUsers = users.filter(u => u.email === 'faseehj11@gmail.com');
    
    if (faseehUsers.length > 0) {
      faseehUsers.forEach((user, idx) => {
        console.log(`\nAccount ${idx + 1}:`);
        console.log(`   ID: ${user._id}`);
        console.log(`   Username: ${user.username}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Password Hash: ${user.password}`);
        console.log(`   Created: ${user.createdAt}`);
      });
      
      if (faseehUsers.length > 1) {
        console.log('\n⚠️  WARNING: Multiple accounts with same email!');
        console.log('You should delete the duplicate accounts.');
      }
    } else {
      console.log('\n❌ No user found with email: faseehj11@gmail.com');
    }

    mongoose.connection.close();
    console.log('\n\n✅ Database check completed!');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

checkDatabase();
