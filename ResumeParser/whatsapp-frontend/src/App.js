import React from "react";
import ResumeTable from "./components/ResumeTable";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary mb-4">Resume Parser Dashboard</h1>
      </div>
      <ResumeTable />
    </div>
  );
};

export default App;
