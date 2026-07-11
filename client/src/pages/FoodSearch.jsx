import { useState } from "react";
import API from "../services/api";
import "./FoodSearch.css";

function FoodSearch() {
  const [food, setFood] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchFood = async () => {
    if (!food.trim()) {
      alert("Please enter a food name");
      return;
    }

    try {
      setLoading(true);

      const res = await API.get(`/food/search?q=${food}`);

      setResults(res.data.products);
    } catch (err) {
      console.error(err);
      alert("Food not found");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="food-container">
      <h1>🍎 Food Search</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter food name..."
          value={food}
          onChange={(e) => setFood(e.target.value)}
        />

        <button onClick={searchFood}>Search</button>
      </div>

      {loading && <h3>Loading...</h3>}

      {!loading && results.length === 0 && (
        <p>No food searched yet.</p>
      )}

      {results.map((item, index) => (
        <div className="food-card" key={index}>
          <h2>{item.product_name}</h2>

          <p>
            🔥 <strong>Calories:</strong>{" "}
            {item.nutriments.energy_kcal_100g} kcal
          </p>

          <p>
            💪 <strong>Protein:</strong>{" "}
            {item.nutriments.proteins_100g} g
          </p>

          <p>
            🥑 <strong>Fat:</strong>{" "}
            {item.nutriments.fat_100g} g
          </p>

          <p>
            🌾 <strong>Carbohydrates:</strong>{" "}
            {item.nutriments.carbohydrates_100g} g
          </p>
        </div>
      ))}
    </div>
  );
}

export default FoodSearch;