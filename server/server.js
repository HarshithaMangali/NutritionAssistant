
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const connectDB = require("./config/db");

// Load .env
dotenv.config({
  path: path.join(__dirname, ".env"),
});

// DB connection
connectDB();

const app = express();

// ✅ MIDDLEWARE FIRST (IMPORTANT)
app.use(cors());
app.use(express.json());
app.use("/api/water", require("./routes/waterRoutes"));

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/meals", require("./routes/mealRoutes"));
app.use("/api/food", require("./routes/foodRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/nutrition", require("./routes/nutritionRoutes"));
app.use("/api/goal", require("./routes/goalRoutes"));
app.use("/api/charts", require("./routes/chartRoutes"));

// Test route
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// Debug
console.log("USDA KEY →", process.env.USDA_API_KEY);

// PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});