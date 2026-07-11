import { useEffect, useState } from "react";
import API from "../services/api";
import "./WaterTracker.css";

function WaterTracker() {
  const [water, setWater] = useState(null);

  const fetchWater = async () => {
    try {
      const res = await API.get("/water");
      setWater(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchWater();
  }, []);

  const drinkWater = async () => {
    try {
      await API.put("/water/drink");
      fetchWater();
    } catch (err) {
      console.log(err);
    }
  };

  const resetWater = async () => {
    try {
      await API.put("/water/reset");
      fetchWater();
    } catch (err) {
      console.log(err);
    }
  };

  if (!water) return <h2>Loading...</h2>;

  return (
    <div className="water-container">
      <h1>💧 Water Intake Tracker</h1>

      <div className="water-card">
        <h2>Daily Goal: {water.goal} ml</h2>

        <p><strong>Current Intake:</strong> {water.current} ml</p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${water.progress}%` }}
          ></div>
        </div>

        <h3>{Math.round(water.progress)}% Completed</h3>

        <div className="btn-group">
          <button onClick={drinkWater}>+250 ml</button>

          <button className="reset-btn" onClick={resetWater}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default WaterTracker;