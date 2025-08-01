import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Employees from './components/Employees';
import Jobs from './components/Jobs';

function App() {
  return (
    <Router>
      <div className="container mt-4">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">HRM Portal</Link>
            <div className="navbar-nav">
              <Link className="nav-link" to="/employees">Employees</Link>
              <Link className="nav-link" to="/jobs">Jobs</Link>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/employees" element={<Employees />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/" element={
            <div className="jumbotron">
              <h1>Welcome to HRM Portal</h1>
              <p>Use the navigation above to manage employees and job postings.</p>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
