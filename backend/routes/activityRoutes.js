
const express = require("express");
const router = express.Router();

const {
  getPublicActivity,
} = require("../controllers/activityController");

// Public activity feed (no login required)
router.get("/", getPublicActivity);

module.exports = router;
