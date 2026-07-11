import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

function NutritionCharts({ meals }) {
  // Convert backend meals → chart format
  const data = meals.map((meal) => ({
    name: meal.name,
    calories: meal.calories,
    protein: meal.protein,
    fat: meal.fat,
  }));

  return (
    <div style={{ width: "100%", marginTop: "30px" }}>
      
      <h2>📈 Calories Trend</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="calories" stroke="#ff7300" />
        </LineChart>
      </ResponsiveContainer>

      <h2 style={{ marginTop: "40px" }}>💪 Protein vs Fat</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="protein" fill="#4CAF50" />
          <Bar dataKey="fat" fill="#2196F3" />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default NutritionCharts;