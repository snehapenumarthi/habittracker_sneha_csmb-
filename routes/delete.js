const express = require("express");
const router = express.Router();
const Habit = require("../models/Habit");

// DELETE /api/habits/:id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Habit.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Habit not found" });
    }

    // Matches original api.js contract: deleteHabit returns the FULL updated habits array
    const allHabits = await Habit.find().sort({ createdAt: 1 });
    res.json(allHabits);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;