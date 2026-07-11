const express = require("express");
const router = express.Router();
const Meal = require("../models/Meal");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  try {
    const meals = await Meal.find({ userId: req.user.id });

    const totalMeals = meals.length;

    const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
    const totalProtein = meals.reduce((sum, m) => sum + m.protein, 0);
    const totalFat = meals.reduce((sum, m) => sum + m.fat, 0);

    const today = new Date().toDateString();

    const todayMeals = meals.filter(
      (m) => new Date(m.createdAt).toDateString() === today
    );

    res.json({
      totalMeals,
      totalCalories,
      totalProtein,
      totalFat,
      todayMeals: todayMeals.length,
      recentMeals: meals.slice(-5).reverse(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;