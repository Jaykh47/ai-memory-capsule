import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CapsulePage from './pages/CapsulePage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/capsule/:id" element={<CapsulePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;