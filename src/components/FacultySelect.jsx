import React from "react";

const faculties = [
  { name: "Dr. Prasad", subject: "Data Structures" },
  { name: "Prof. Anuradha", subject: "Operating Systems" },
  { name: "Dr.Visha", subject: "Database Management" },
  { name: "Prof. Srivalli", subject: "Computer Networks" },
  { name: "Dr. Tulasi", subject: "Software Engineering" },
  { name: "Prof. David", subject: "Artificial Intelligence" },
];

function FacultySelection({ onSelect }) {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>Select Faculty Member</h2>
      <p style={{ textAlign: "center", color: "#555" }}>
        Choose a faculty member to provide your feedback
      </p>

      {/* 👇 Fixed grid: exactly 3 columns per row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "25px",
          marginTop: "30px",
        }}
      >
        {faculties.map((faculty, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#fff",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              padding: "25px",
              textAlign: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "#f0f0f0",
                margin: "0 auto 15px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                color: "#555",
              }}
            >
              {faculty.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <h3 style={{ margin: "5px 0" }}>{faculty.name}</h3>
            <p style={{ color: "#666", fontWeight: "500" }}>{faculty.subject}</p>
            <p style={{ color: "#999", marginBottom: "15px" }}>Computer Science</p>
            <button
              onClick={() => onSelect(faculty.name)}
              style={{
                backgroundColor: "#000",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Give Feedback
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FacultySelection;