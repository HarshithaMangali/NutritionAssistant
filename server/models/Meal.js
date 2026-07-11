const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  name: String,
  calories: Number,
  protein: Number,
  fat: Number,

  carbs: {
    type: Number,
    default: 0,
  },

  category: {
    type: String,
    enum: ["Breakfast", "Lunch", "Dinner", "Snack"],
    default: "Snack",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Meal", mealSchema);