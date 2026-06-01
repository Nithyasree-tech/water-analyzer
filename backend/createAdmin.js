const mongoose = require('mongoose');
const User = require('./models/user');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.log(err));

const createAdmin = async () => {
  try {
    const admin = new User({
      industryName: 'Admin',
      industryType: 'Other',
      companySize: 'Large',
      email: 'admin@cto.com',
      password: 'admin123',
      role: 'admin'
    });
    await admin.save();
    console.log('✅ Admin created successfully!');
    console.log('📧 Email: admin@cto.com');
    console.log('🔑 Password: admin123');
    process.exit();
  } catch (error) {
    console.log('❌ Error:', error.message);
    process.exit(1);
  }
};

createAdmin();