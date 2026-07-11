import { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/dashboard");
        setData(res.data);
      } catch (err) {
        console.error("Dashboard Error:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="dashboard">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="dashboard">
        <h2>Failed to load dashboard.</h2>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>🍽 Nutrition Dashboard</h1>

      <div className="cards">
        <div className="card">
          <div className="icon">🍽</div>
          <h3>Total Meals</h3>
          <h2>{data.totalMeals}</h2>
        </div>

        <div className="card">
          <div className="icon">🔥</div>
          <h3>Total Calories</h3>
          <h2>{data.totalCalories} kcal</h2>
        </div>

        <div className="card">
          <div className="icon">💪</div>
          <h3>Total Protein</h3>
          <h2>{data.totalProtein} g</h2>
        </div>

        <div className="card">
          <div className="icon">🥑</div>
          <h3>Total Fat</h3>
          <h2>{data.totalFat} g</h2>
        </div>

        <div className="card">
          <div className="icon">📅</div>
          <h3>Today's Meals</h3>
          <h2>{data.todayMeals}</h2>
        </div>
      </div>

      <h2 style={{ marginTop: "40px" }}>🍴 Recent Meals</h2>

      {data.recentMeals.length === 0 ? (
        <p>No meals added yet.</p>
      ) : (
        data.recentMeals.map((meal) => (
          <div className="meal-card" key={meal._id}>
            <h3>{meal.name}</h3>

            <p>
              🔥 <strong>Calories:</strong> {meal.calories} kcal
            </p>

            <p>
              💪 <strong>Protein:</strong> {meal.protein} g
            </p>

            <p>
              🥑 <strong>Fat:</strong> {meal.fat} g
            </p>

            {meal.category && (
              <p>
                🍴 <strong>Category:</strong> {meal.category}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;