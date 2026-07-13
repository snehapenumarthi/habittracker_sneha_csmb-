const express = require("express");
const router = express.Router();
const Habit = require("../models/Habit");

// POST /api/habits
// body: { habitName, color, targetDays, isNegative }
router.post("/", async (req, res) => {
  try {
    const { habitName, color, targetDays, isNegative } = req.body;

    if (!habitName || !habitName.trim()) {
      return res.status(400).json({ error: "habitName is required" });
    }

    const habit = new Habit({
      habitName: habitName.trim(),
      color: color || "#f59e0b",
      isNegative: !!isNegative,
      targetDays: Number(targetDays) || 7,
      logs: {},
    });

    const saved = await habit.save();
    // Matches original api.js contract: addHabit returns the single new habit
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;