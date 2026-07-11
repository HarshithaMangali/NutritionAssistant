import { useEffect, useState } from "react";
import API from "../services/api";
import "./NutritionAnalysis.css";

function NutritionAnalysis() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchNutrition = async () => {
      try {
        const res = await API.get("/nutrition");
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchNutrition();
  }, []);

  if (!data) return <h2>Loading...</h2>;

  return (
    <div className="nutrition-container">
      <h1>🥗 Nutrition Analysis</h1>

      <div className="nutrition-card">
        <h2>Today's Nutrition</h2>

        <p>🔥 Calories: {data.calories} kcal</p>
        <p>💪 Protein: {data.protein} g</p>
        <p>🥑 Fat: {data.fat} g</p>
        <p>🌾 Carbs: {data.carbs} g</p>
      </div>

      <div className="nutrition-card">
        <h2>Suggestions</h2>

        {data.suggestions.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  );
}

export default NutritionAnalysis;