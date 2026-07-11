const express = require("express");
const router = express.Router();

const Meal = require("../models/Meal");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  try {
    const meals = await Meal.find({ userId: req.user.id });

    const calories = meals.reduce((sum, meal) => sum + meal.calories, 0);
    const protein = meals.reduce((sum, meal) => sum + meal.protein, 0);
    const fat = meals.reduce((sum, meal) => sum + meal.fat, 0);
    const carbs = meals.reduce((sum, meal) => sum + meal.carbs, 0);

    const suggestions = [];

    if (protein >= 60)
      suggestions.push("✅ Good protein intake");
    else
      suggestions.push("⚠️ Increase protein intake");

    if (fat > 70)
      suggestions.push("⚠️ Reduce fat intake");
    else
      suggestions.push("✅ Healthy fat intake");

    if (calories > 2200)
      suggestions.push("⚠️ Calories are high");
    else
      suggestions.push("✅ Calories are within the daily goal");

    if (carbs < 150)
      suggestions.push("⚠️ Eat more healthy carbohydrates");
    else
      suggestions.push("✅ Good carbohydrate intake");

    suggestions.push("🥗 Eat more fruits and vegetables");
    suggestions.push("💧 Drink at least 3 liters of water");

    res.json({
      calories,
      protein,
      fat,
      carbs,
      suggestions,
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;