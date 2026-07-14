const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const uri = "mongodb+srv://hemachundru24:harshitha2212@cluster0.dxkq4f3.mongodb.net/habittracker";
    await mongoose.connect(uri);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB Connection Failed");
    console.log(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
