import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import NutritionAnalysis from "./pages/NutritionAnalysis";
import DailyGoal from "./pages/DailyGoal";
import WaterTracker from "./pages/WaterTracker";
import FoodSearch from "./pages/FoodSearch";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AddMeal from "./pages/AddMeal";
import MealHistory from "./pages/MealHistory";
import BMICalculator from "./pages/BMICalculator";
import Charts from "./pages/Charts";

function App() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

        {/* Meals */}
        <Route path="/addmeal" element={<AddMeal />} />
        <Route path="/meals" element={<MealHistory />} />

        {/* BMI Calculator */}
        <Route path="/bmi" element={<BMICalculator />} />
        <Route path="/nutrition" element={<NutritionAnalysis />} />
        <Route path="/goal" element={<DailyGoal />} />
        <Route path="/charts" element={<Charts />} />
        <Route path="/water" element={<WaterTracker />} />
        <Route path="/food" element={<FoodSearch />} />
      </Routes>
    </>
  );
}

export default App;