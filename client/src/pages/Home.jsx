import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>🥗 Welcome to Nutrition Assistant</h1>

          <p>
            Take control of your health by tracking meals, monitoring nutrition,
            calculating BMI, setting daily goals, and staying hydrated—all in
            one place.
          </p>

          <div className="hero-buttons">
            <Link to="/register">
              <button className="primary-btn">Get Started</button>
            </Link>

            <Link to="/login">
              <button className="secondary-btn">Login</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">

        <h2>✨ Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🍽 Meal Tracking</h3>
            <p>
              Record your meals and monitor calories, protein and fat intake.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Dashboard</h3>
            <p>
              View nutrition statistics, recent meals and health progress.
            </p>
          </div>

          <div className="feature-card">
            <h3>🧮 BMI Calculator</h3>
            <p>
              Calculate your Body Mass Index and know your health category.
            </p>
          </div>

          <div className="feature-card">
            <h3>🎯 Daily Goal</h3>
            <p>
              Set daily calorie goals and monitor your progress.
            </p>
          </div>

          <div className="feature-card">
            <h3>💧 Water Tracker</h3>
            <p>
              Keep track of your daily water intake with a progress bar.
            </p>
          </div>

          <div className="feature-card">
            <h3>🍎 Food Search</h3>
            <p>
              Search thousands of foods and view detailed nutrition values.
            </p>
          </div>

        </div>
      </section>

      {/* About */}
      <section className="about">
        <h2>🌱 Why Choose Nutrition Assistant?</h2>

        <p>
          Nutrition Assistant helps you develop healthy eating habits by
          providing meal tracking, nutrition analysis, BMI calculation,
          water intake tracking, and insightful dashboards. It is designed
          to support your wellness journey with a simple and user-friendly
          interface.
        </p>
      </section>

    </div>
  );
}

export default Home;