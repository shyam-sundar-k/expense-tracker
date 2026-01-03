const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // full name
    username: { type: String, required: true, unique: true }, // NEW
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["Admin", "Accountant", "User"],
      default: "User",
    },
    status: { type: String, default: "Active" },
    branch: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
