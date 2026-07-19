require('dotenv').config({ path: '../backend/.env' });
const mongoose = require('mongoose');
const Scheme = require('../backend/models/Scheme');

const run = async () => {
  try {
    console.log('Connecting to MONGO_URI:', process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected!');

    const schemeData = {
      title: "Test Scheme " + Date.now(),
      description: "Test description",
      state: "Central",
      amount: 100000,
      eligibilityDescription: "Test eligibility",
      accidentType: "Road Accident"
    };

    console.log('Attempting to create scheme...');
    const created = await Scheme.create(schemeData);
    console.log('Created Scheme successfully:', created);

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('TEST ERROR:', err);
    process.exit(1);
  }
};

run();
