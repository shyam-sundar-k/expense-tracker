const User = require("../models/User");
const bcrypt = require("bcryptjs");

/* ==========================
   GET ALL USERS
========================== */
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

/* ==========================
   CREATE USER (ADMIN)
========================== */
exports.createUser = async (req, res) => {
  try {
    const { name, username, email, password, role, branch } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const existing = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existing) {
      return res
        .status(400)
        .json({ message: "Email or username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
      role,
      branch,
    });

    res.status(201).json({
      id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      role: user.role,
      branch: user.branch,
    });
  } catch {
    res.status(500).json({ message: "Failed to create user" });
  }
};

/* ==========================
   UPDATE USER
========================== */
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).select("-password");

    res.json(user);
  } catch {
    res.status(500).json({ message: "Failed to update user" });
  }
};

/* ==========================
   DELETE USER
========================== */
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
  } catch {
    res.status(500).json({ message: "Failed to delete user" });
  }
};
