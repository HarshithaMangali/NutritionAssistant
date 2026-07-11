import { useEffect, useState } from "react";
import API from "../services/api";
import "./DailyGoal.css";

function DailyGoal() {
  const [goalData, setGoalData] = useState(null);

  useEffect(() => {
    const fetchGoal = async () => {
      try {
        const res = await API.get("/goal");
        setGoalData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchGoal();
  }, []);

  if (!goalData) return <h2>Loading...</h2>;

  return (
    <div className="goal-container">
      <h1>🎯 Daily Goal Tracker</h1>

      <div className="goal-card">
        <h2>Goal: {goalData.goal} kcal</h2>

        <p>🍽️ Consumed: {goalData.consumed} kcal</p>

        <p>🔥 Remaining: {goalData.remaining} kcal</p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${goalData.progress}%` }}
          ></div>
        </div>

        <h3>{goalData.progress}% Completed</h3>
      </div>
    </div>
  );
}

export default DailyGoal;