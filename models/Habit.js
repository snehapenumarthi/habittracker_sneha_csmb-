const mongoose = require("mongoose");

// This schema mirrors EXACTLY what the frontend (api.js / Dashboard.jsx / HabitTable.jsx)
// expects: habitName, color, isNegative, targetDays, and logs as a { "YYYY-MM-DD": true } map.
const HabitSchema = new mongoose.Schema(
  {
    habitName: { type: String, required: true, trim: true },
    color: { type: String, default: "#f59e0b" },
    isNegative: { type: Boolean, default: false },
    targetDays: { type: Number, default: 7 },
    logs: { type: Map, of: Boolean, default: {} }, // { "2026-02-04": true, ... }
  },
  { timestamps: true }
);

// Mongoose Maps don't turn into plain JSON objects automatically -
// without this, the frontend would receive logs as [object Map] instead of {date: true}.
HabitSchema.set("toJSON", {
  transform: (doc, ret) => {
    if (ret.logs instanceof Map) {
      ret.logs = Object.fromEntries(ret.logs);
    }
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model("Habit", HabitSchema);