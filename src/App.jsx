import React from 'react';
import Home from "./componect/Home";
import Register from './componect/Register';
import Report from './componect/Report';
import Edit from './componect/Edit';
import { BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Router>
        <nav className="bg-blue-600 text-white p-4">
          <ul className="flex gap-4 container justify-between">
            <li><Link className="hover:text-gray-200" to="/">Home</Link></li>
            <li><Link className="hover:text-gray-200" to="/register">Register</Link></li>
            <li><Link className="hover:text-gray-200" to="/report">Report</Link></li>
            
          </ul>
        </nav>

        <div className="p-6">
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/register' element={<Register />} />
            <Route path='/report' element={<Report />} />
            <Route path='/edit/:id' element={<Edit />} />
          
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;