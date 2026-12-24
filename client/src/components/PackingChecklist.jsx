
import { useState } from "react";

function PackingChecklist() {
  const items = [
    "Clothes",
    "Jacket",
    "Comfortable shoes",
    "Toothbrush and toothpaste",
    "Skincare products",
    "Medicines",
    "Phone charger",
    "Power bank",
    "Water bottle",
    "ID proof",
    "Sunglasses",
    "Travel documents",
  ];

  const [packed, setPacked] = useState([]);

  const handleCheck = (item) => {
    setPacked((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  const progress = Math.round((packed.length / items.length) * 100);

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
          My Packing Checklist
        </h1>

        <p style={{ textAlign: "center", color: "#666" }}>
          {packed.length} of {items.length} items packed
        </p>

        <div style={{
          height: "10px",
          background: "#e5eaf0",
          borderRadius: "10px",
          overflow: "hidden",
          margin: "20px 0 30px"
        }}>
          <div style={{
            width: `${progress}%`,
            height: "100%",
            background: "#e69b45",
            transition: "width 0.3s"
          }} />
        </div>

        {items.map((item) => (
          <label key={item} style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "13px",
            marginBottom: "10px",
            background: "#f8fafc",
            borderRadius: "8px",
            cursor: "pointer",
            color: "#17324d"
          }}>
            <input
              type="checkbox"
              checked={packed.includes(item)}
              onChange={() => handleCheck(item)}
            />
            <span style={{
              textDecoration: packed.includes(item) ? "line-through" : "none",
              color: packed.includes(item) ? "#888" : "#17324d"
            }}>
              {item}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default PackingChecklist;
