const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  uid: String,
  name: String,
  email: String,
  photo: String,
  provider: String,
  role: {
    type: String,
    default: "user"
  }
});

module.exports = mongoose.model("User", userSchema);
