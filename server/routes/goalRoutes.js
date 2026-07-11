const express = require("express");
const router = express.Router();

const Meal = require("../models/Meal");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  try {
    const meals = await Meal.find({ userId: req.user.id });

    const goal = 2000;

    const consumed = meals.reduce(
      (sum, meal) => sum + Number(meal.calories),
      0
    );

    const remaining = Math.max(goal - consumed, 0);

    const progress = Math.min(
      Math.round((consumed / goal) * 100),
      100
    );

    res.json({
      goal,
      consumed,
      remaining,
      progress,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;