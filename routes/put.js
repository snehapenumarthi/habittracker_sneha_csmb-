const express = require("express");
const router = express.Router();
const Habit = require("../models/Habit");

// PUT /api/habits/:id/toggle
// body: { date: "2026-02-18" }
router.put("/:id/toggle", async (req, res) => {
  try {
    const { date } = req.body;
    if (!date) {
      return res.status(400).json({ error: "date is required" });
    }

    const habit = await Habit.findById(req.params.id);
    if (!habit) {
      return res.status(404).json({ error: "Habit not found" });
    }

    const current = habit.logs.get(date) || false;

    // Atomic partial update: only touches logs.<date>, so it doesn't re-validate
    // the whole document (which was breaking on legacy docs missing habitName).
    await Habit.findByIdAndUpdate(
      req.params.id,
      { $set: { [`logs.${date}`]: !current } },
      { runValidators: false }
    );

    // Matches original api.js contract: toggleComplete returns the FULL updated habits array
    const allHabits = await Habit.find().sort({ createdAt: 1 });
    res.json(allHabits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;