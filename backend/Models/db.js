const mongoose = require("mongoose");

const Userschema = new mongoose.Schema({
  Username: { type: String, required: true, unique: true },
  Password: { type: String, required: true },
  role: { type: String, default: "user" }
});

module.exports = mongoose.model("Person", Userschema);

