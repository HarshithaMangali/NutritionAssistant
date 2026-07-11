import { useState } from "react";
import "./BMI.css";

function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");
  const [result, setResult] = useState(null);

  const calculateBMI = (e) => {
    e.preventDefault();

    if (!weight || !feet) return;

    // Convert feet & inches to cm
    const totalInches = Number(feet) * 12 + Number(inches);
    const heightCm = totalInches * 2.54;
    const heightM = heightCm / 100;

    const bmi = weight / (heightM * heightM);

    let status = "";

    if (bmi < 18.5) status = "Underweight";
    else if (bmi < 24.9) status = "Normal";
    else if (bmi < 29.9) status = "Overweight";
    else status = "Obese";

    setResult({
      bmi: bmi.toFixed(1),
      status,
      heightCm: heightCm.toFixed(1),
    });
  };

  return (
    <div className="bmi-container">
      <h1>🧮 BMI Calculator</h1>

      <form onSubmit={calculateBMI} className="bmi-form">
        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Height (Feet)"
          value={feet}
          onChange={(e) => setFeet(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Height (Inches)"
          value={inches}
          onChange={(e) => setInches(e.target.value)}
        />

        <button type="submit">Calculate BMI</button>
      </form>

      {result && (
        <div className="bmi-result">
          <h2>Result</h2>

          <p>
            <strong>Height:</strong> {result.heightCm} cm
          </p>

          <p>
            <strong>BMI:</strong> {result.bmi}
          </p>

          <p>
            <strong>Status:</strong> {result.status}
          </p>
        </div>
      )}
    </div>
  );
}

export default BMICalculator;