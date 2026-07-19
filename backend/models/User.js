const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firebaseUid: String,
  name: String,
  email: String,
  phone: String,
  aadhaar: String,
  state: String,
  district: String,
  address: String,
  photo: String,
  loginType: String, // 'google' | 'email'
  role: {
    type: String,
    default: "user"
  }
});

module.exports = mongoose.model("User", userSchema);
