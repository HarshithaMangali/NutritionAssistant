import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./MealHistory.css";

function MealHistory() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetchMeals();
  }, []);

  const fetchMeals = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/meals", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMeals(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch meals");
    }
  };

  const deleteMeal = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this meal?"
  );

  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem("token");

    await API.delete(`/meals/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("Meal deleted successfully!");

    fetchMeals();
  } catch (error) {
    console.error(error);
    alert(error.response?.data?.error || "Delete failed");
  }
};

  return (
    <div className="meal-history">
      <h2>Meal History</h2>

      {meals.length === 0 ? (
        <p>No meals found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Meal</th>
              <th>Calories</th>
              <th>Protein</th>
              <th>Fat</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {meals.map((meal) => (
              <tr key={meal._id}>
                <td>{meal.name}</td>
                <td>{meal.calories}</td>
                <td>{meal.protein} g</td>
                <td>{meal.fat} g</td>

                <td>
                  <Link to={`/edit-meal/${meal._id}`}>
                    <button className="edit-btn">Edit</button>
                  </Link>

                  <button
                    className="delete-btn"
                    onClick={() => deleteMeal(meal._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MealHistory;