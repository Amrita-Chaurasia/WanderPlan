
import { useState } from "react";

function BudgetBreakdown() {
  const [budget, setBudget] = useState(15000);

  const [expenses, setExpenses] = useState({
    Transport: 4000,
    Hotel: 5000,
    Food: 2500,
    Activities: 2000,
    Miscellaneous: 1500,
  });

  const total = Object.values(expenses).reduce(
    (sum, value) => sum + Number(value),
    0
  );

  const remaining = budget - total;

  const handleChange = (category, value) => {
    setExpenses({ ...expenses, [category]: Number(value) });
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "8px",
    border: "1px solid #d5dce5",
    borderRadius: "7px",
    boxSizing: "border-box",
    fontSize: "15px"
  };

  return (
    <div style={{
      minHeight: "80vh",
      padding: "50px 20px",
      background: "#f4f7fb"
    }}>
      <div style={{
        maxWidth: "650px",
        margin: "auto",
        background: "white",
        padding: "30px",
        borderRadius: "14px",
        boxShadow: "0 4px 18px rgba(0,0,0,0.07)"
      }}>
        <h1 style={{ color: "#17324d", textAlign: "center" }}>
          Travel Budget Planner
        </h1>

        <label>Total Budget (₹)</label>
        <input
          type="number"
          min="0"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          style={inputStyle}
        />

        <h3 style={{ color: "#17324d", marginTop: "30px" }}>
          Expense Breakdown
        </h3>

        {Object.keys(expenses).map((category) => (
          <div key={category} style={{ margin: "18px 0" }}>
            <label>{category} (₹)</label>
            <input
              type="number"
              min="0"
              value={expenses[category]}
              onChange={(e) => handleChange(category, e.target.value)}
              style={inputStyle}
            />
          </div>
        ))}

        <div style={{
          background: "#f4f7fb",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "25px"
        }}>
          <h3>Total Expenses: ₹{total.toLocaleString("en-IN")}</h3>

          <h3 style={{
            color: remaining >= 0 ? "green" : "red"
          }}>
            {remaining >= 0
              ? `Remaining Budget: ₹${remaining.toLocaleString("en-IN")}`
              : `Budget Exceeded: ₹${Math.abs(remaining).toLocaleString("en-IN")}`}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default BudgetBreakdown;
