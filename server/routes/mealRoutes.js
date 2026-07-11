const express = require("express");
const router = express.Router();

const Meal = require("../models/Meal");
const auth = require("../middleware/auth");


// ➤ ADD MEAL
router.post("/add", auth, async (req, res) => {
  try {
    const meal = new Meal({
      userId: req.user.id,
      name: req.body.name,
      calories: req.body.calories,
      protein: req.body.protein,
      fat: req.body.fat,
      carbs: req.body.carbs,
    });

    await meal.save();
    res.json(meal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ➤ GET MEALS
router.get("/", auth, async (req, res) => {
  try {
    const meals = await Meal.find({ userId: req.user.id });
    res.json(meals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ➤ UPDATE MEAL
router.put("/:id", auth, async (req, res) => {
  try {
    const meal = await Meal.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!meal) {
      return res.status(404).json({ error: "Meal not found" });
    }

    meal.name = req.body.name;
    meal.calories = req.body.calories;
    meal.protein = req.body.protein;
    meal.fat = req.body.fat;
    meal.carbs = req.body.carbs;

    await meal.save();

    res.json({
      message: "Meal updated successfully",
      meal,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ➤ DELETE MEAL
router.delete("/:id", auth, async (req, res) => {
  try {
    const meal = await Meal.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!meal) {
      return res.status(404).json({ error: "Meal not found" });
    }

    await Meal.findByIdAndDelete(req.params.id);

    res.json({
      message: "Meal deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;