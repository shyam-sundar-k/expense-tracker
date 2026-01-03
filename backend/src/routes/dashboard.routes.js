const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const { getDashboardSummary } = require("../controllers/dashboard.controller");

router.get("/summary", auth, getDashboardSummary);

module.exports = router;
