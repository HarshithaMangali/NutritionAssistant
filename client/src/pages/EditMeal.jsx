import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "./Register.css";

function EditMeal() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meal, setMeal] = useState({
    name: "",
    calories: "",
    protein: "",
    fat: "",
    carbs: "",
  });

  useEffect(() => {
    fetchMeal();
  }, []);

  const fetchMeal = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/meals", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const selectedMeal = response.data.find((m) => m._id === id);

      if (selectedMeal) {
        setMeal(selectedMeal);
      }
    } catch (error) {
      console.error(error);
    }
  };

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

      await API.put(`/meals/${id}`, meal, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Meal updated successfully!");

      navigate("/meal-history");
    } catch (error) {
      alert(error.response?.data?.error || "Update failed");
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Edit Meal</h2>

        <input
          type="text"
          name="name"
          value={meal.name}
          onChange={handleChange}
          placeholder="Meal Name"
          required
        />

        <input
          type="number"
          name="calories"
          value={meal.calories}
          onChange={handleChange}
          placeholder="Calories"
          required
        />

        <input
          type="number"
          name="protein"
          value={meal.protein}
          onChange={handleChange}
          placeholder="Protein"
          required
        />

        <input
          type="number"
          name="fat"
          value={meal.fat}
          onChange={handleChange}
          placeholder="Fat"
          required
        />
        <input
  type="number"
  name="carbs"
  placeholder="Carbs"
  value={formData.carbs}
  onChange={handleChange}
/>

        <button type="submit">Update Meal</button>
      </form>
    </div>
  );
}

export default EditMeal;