import React, { useState } from "react";
import LoginForm from "./components/LoginForm";
import FacultySelection from "./components/FacultySelect";
import FeedbackForm from "./components/FeedbackForm";
import Navbar from "./components/Navbar";
import ThankYou from "./components/ThankYou";

function App() {
  const [page, setPage] = useState("login");
  const [selectedFaculty, setSelectedFaculty] = useState("");

  const handleLogin = () => setPage("selectFaculty");
  const handleFacultySelect = (faculty) => {
    setSelectedFaculty(faculty);
    setPage("feedback");
  };
  const handleFeedbackSubmit = () => setPage("thankyou");
  const handleBackToLogin = () => setPage("login");

  return (
    <div style={{ fontFamily: "Arial" }}>
      <Navbar onHomeClick={() => setPage("login")} />
      <div style={{ textAlign: "center", padding: "20px" }}>
        {page === "login" && <LoginForm onLogin={handleLogin} />}
        {page === "selectFaculty" && <FacultySelection onSelect={handleFacultySelect} />}
        {page === "feedback" && (
          <FeedbackForm faculty={selectedFaculty} onSubmitFeedback={handleFeedbackSubmit} />
        )}
        {page === "thankyou" && <ThankYou onBackToLogin={handleBackToLogin} />}
      </div>
    </div>
  );
}

export default App;
