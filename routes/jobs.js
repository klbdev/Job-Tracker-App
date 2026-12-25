const express = require("express");
const router = express.Router();
const Jobs = require("../models/Jobs");
const jwt = require("jsonwebtoken");

// This helper function returns the date n days ago from today.
const daysAgo = (n, endOfDay = false) => {
  const date = new Date();
  // date.setDate(): sets the day of the month
  // date.getDate(): gets the day of the month
  date.setDate(date.getDate() - n);
  endOfDay ? date.setUTCHours(23, 59, 59, 999) : date.setUTCHours(0, 0, 0, 0);
  return date;
};

// GET: display jobs
router.get("/", async (req, res) => {
  try {
    // get payload from JWT
    const credentials = jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET || "a",
    );

    // unpack query parameters (for filter)
    const { sortBy, orderBy, employmentType, status, timeframe } = req.query;
    const findQuery = {
      userId: credentials.id,
    };

    // employmentType & status may be undefined, omit as necessary.
    if (employmentType) {
      findQuery.type = employmentType;
    }
    if (status) {
      findQuery.status = status;
    }

    // timeframe filter check
    switch (timeframe) {
      case "last7d":
        findQuery.dateApplied = { $gte: daysAgo(7) };
        break;
      case "last30d":
        findQuery.dateApplied = { $gte: daysAgo(30) };
        break;
      case "followUp14d":
        findQuery.dateApplied = { $lte: daysAgo(14, true) };
        findQuery.status = "Applied";
        break;
      case "allTime":
      default:
        break;
    }

    // Query mongoose
    const jobsEntries = await Jobs.find(findQuery, {
      userId: false,
    }).sort({ [sortBy]: Number(orderBy) });

    return res.status(200).json({
      jobsEntries,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST: insert new jobs
router.post("/", async (req, res) => {
  try {
    // get payload from JWT
    const credentials = jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET || "a",
    );

    const { role, company, type, status, dateApplied, location, notes } =
      req.body;
    // Insert into mongoose
    await Jobs.insertOne({
      userId: credentials.id,
      role,
      company,
      type,
      status,
      dateApplied,
      location,
      notes,
    });
    return res.status(201).json({ message: "Job inserted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH: update job
router.patch("/:_id", async (req, res) => {
  try {
    // Update mongoose
    await Jobs.updateOne({ _id: req.params._id }, { $set: req.body });
    return res.status(200).json({ message: "Job updated successfully." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE: delete job
router.delete("/:_id", async (req, res) => {
  try {
    // Delete from mongoose
    await Jobs.deleteOne({ _id: req.params._id });
    return res.status(200).json({ message: "Job deleted successfully." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
