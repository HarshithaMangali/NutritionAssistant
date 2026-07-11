import { useState } from "react";
import API from "../services/api";
import "./Register.css";

function AddMeal() {
  const [meal, setMeal] = useState({
    name: "",
    calories: "",
    protein: "",
    fat: "",
    carbs: "",
  });

  const handleChange = (e) => {
    setMeal({
      ...meal,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post("/meals/add", meal, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Meal added successfully!");

      // reset form
      setMeal({
        name: "",
        calories: "",
        protein: "",
        fat: "",
        carbs: "",
      });
    } catch (error) {
      alert(error.response?.data?.error || "Failed to add meal");
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Add Meal</h2>

        <input
          type="text"
          name="name"
          placeholder="Meal Name"
          value={meal.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="calories"
          placeholder="Calories"
          value={meal.calories}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="protein"
          placeholder="Protein (g)"
          value={meal.protein}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="fat"
          placeholder="Fat (g)"
          value={meal.fat}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="carbs"
          placeholder="Carbs"
          value={meal.carbs}
          onChange={handleChange}
        />

        <button type="submit">Add Meal</button>
      </form>
    </div>
  );
}

export default AddMeal;