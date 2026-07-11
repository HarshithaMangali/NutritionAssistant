const express = require("express");
const router = express.Router();

const Meal = require("../models/Meal");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  try {
    const meals = await Meal.find({ userId: req.user.id });

    const chartData = meals.map((meal) => ({
      name: meal.name,
      calories: meal.calories,
      protein: meal.protein,
      fat: meal.fat,
      carbs: meal.carbs,
    }));

    res.json(chartData);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;