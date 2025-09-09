import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";
import MappingPage from "./pages/MappingPage";
import ReviewPage from "./pages/ReviewPage";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<MappingPage />} />
          <Route path="/review" element={<ReviewPage />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
