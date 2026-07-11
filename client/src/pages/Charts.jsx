import { useEffect, useState } from "react";
import API from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./Charts.css";

function Charts() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchCharts = async () => {
      try {
        const res = await API.get("/charts");
        setChartData(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchCharts();
  }, []);

  return (
    <div className="charts-container">
      <h1>📈 Nutrition Charts</h1>

      <div className="chart-card">
        <h2>Calories Per Meal</h2>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="calories" fill="#4CAF50" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Charts;