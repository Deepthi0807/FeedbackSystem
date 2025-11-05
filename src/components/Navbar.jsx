import React from "react";

function Navbar({ onHomeClick }) {
  return (
    <nav
      style={{
        backgroundColor: "#4CAF50",
        color: "white",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ margin: 0 }}>Faculty Feedback System</h2>
      <button
        onClick={onHomeClick}
        style={{
          backgroundColor: "white",
          color: "#4CAF50",
          border: "none",
          padding: "8px 16px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Home
      </button>
    </nav>
  );
}

export default Navbar;
