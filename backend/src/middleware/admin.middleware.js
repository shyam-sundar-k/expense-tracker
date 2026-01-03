module.exports = (req, res, next) => {
  if (req.role !== "Admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
};
