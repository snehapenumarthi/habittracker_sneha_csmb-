require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const habitsGetRoutes = require("./routes/get");
const habitsPostRoutes = require("./routes/post");
const habitsPutRoutes = require("./routes/put");
const habitsDeleteRoutes = require("./routes/delete");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

app.use("/api/habits", habitsGetRoutes);
app.use("/api/habits", habitsPostRoutes);
app.use("/api/habits", habitsPutRoutes);
app.use("/api/habits", habitsDeleteRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));