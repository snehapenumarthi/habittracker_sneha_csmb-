const express = require("express");
const router = express.Router();
const Habit = require("../models/Habit");

// UPDATE HABIT (CRUD)
router.put("/:id", async (req, res) => {
  try {
    const updatedHabit = await Habit.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedHabit) {
      return res.status(404).json({ error: "Habit not found" });
    }

    res.json(updatedHabit);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// TOGGLE HABIT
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

    await Habit.findByIdAndUpdate(
      req.params.id,
      { $set: { [`logs.${date}`]: !current } },
      { runValidators: false }
    );

    const allHabits = await Habit.find().sort({ createdAt: 1 });
    res.json(allHabits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
  
