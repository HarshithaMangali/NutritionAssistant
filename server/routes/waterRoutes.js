const express = require("express");
const router = express.Router();

const Water = require("../models/Water");
const auth = require("../middleware/auth");

// Get today's water intake
router.get("/", auth, async (req, res) => {
  try {
    const today = new Date().toDateString();

    let water = await Water.findOne({
      userId: req.user.id,
    });

    if (!water) {
      water = await Water.create({
        userId: req.user.id,
        amount: 0,
      });
    }

    const goal = 3000;

    res.json({
      goal,
      current: water.amount,
      progress: Math.min((water.amount / goal) * 100, 100),
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Add 250 ml
router.put("/drink", auth, async (req, res) => {
  try {
    let water = await Water.findOne({
      userId: req.user.id,
    });

    if (!water) {
      water = await Water.create({
        userId: req.user.id,
        amount: 250,
      });
    } else {
      water.amount += 250;
      await water.save();
    }

    res.json({
      message: "Water updated",
      current: water.amount,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

// Reset water intake
router.put("/reset", auth, async (req, res) => {
  try {
    let water = await Water.findOne({
      userId: req.user.id,
    });

    if (water) {
      water.amount = 0;
      await water.save();
    }

    res.json({
      message: "Reset successful",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;