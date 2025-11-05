import React from "react";

function ThankYou({ onBackToLogin }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "40px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        width: "400px",
        margin: "100px auto",
        textAlign: "center",
      }}
    >
      <h2>🎉 Thank You!</h2>
      <p>Your feedback has been submitted successfully.</p>
      <button
        onClick={onBackToLogin}
        style={{
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Back to Login
      </button>
    </div>
  );
}

export default ThankYou;
