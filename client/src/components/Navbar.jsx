       import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>Nutrition Assistant</h2>
      </div>

      <ul className="nav-links">
  <li>
    <Link to="/">Home</Link>
  </li>

  {!token ? (
    <>
      <li>
        <Link to="/login">Login</Link>
      </li>

      <li>
        <Link to="/register">Register</Link>
      </li>
    </>
  ) : (
    <>
      <li>
        <Link to="/dashboard">Dashboard</Link>
      </li>

      <li className="dropdown">
        <span>🍽 Meals ▾</span>

        <div className="dropdown-content">
          <Link to="/addmeal">Add Meal</Link>
          <Link to="/meals">Meal History</Link>
        </div>
      </li>

      <li className="dropdown">
        <span>❤️ Health ▾</span>

        <div className="dropdown-content">
          <Link to="/bmi">BMI Calculator</Link>
          <Link to="/nutrition">Nutrition Analysis</Link>
          <Link to="/goal">Daily Goal</Link>
          <Link to="/charts">Charts</Link>
          <Link to="/water">Water Tracker</Link>
          <Link to="/food">Food Search</Link>
        </div>
      </li>

      <li>
        <Link to="/profile">Profile</Link>
      </li>
      

      <li>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </li>
    </>
  )}
</ul>
    </nav>
  );
}

export default Navbar;