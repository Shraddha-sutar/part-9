// App.tsx
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import PatientList from "./components/PatientList";
import PatientPage from "./components/PatientPage";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div>
        <h1>Patientor</h1>
        <nav style={{ marginBottom: "1em" }}>
          <Link to="/">Home</Link>
        </nav>
        <Routes>
          <Route path="/" element={<PatientList />} />
          <Route path="/patients/:id" element={<PatientPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
