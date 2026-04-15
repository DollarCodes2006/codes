import React, { useState } from "react";
import instance from "../api/axios";
import {useNavigate, useParams} from 'react-router-dom';
 
function Edit() {
  const {id} = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "", 
    fullname: "",
    email: "",
    password: "",
  });

const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleReset = () => {
    setFormData({
        username: "",
        fullname: "",
        email: "",
        password: "",
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await instance.put(`/api/user/${id}`, formData);
        alert("User updated successfully!");
        navigate('/report');
    } catch (error) {
        console.error("Error updating user:", error.response?.data || error.message);
        alert("Failed to update user. Please try again.");
    }
  };

    


  return (
    <div className="min-h-screen  bg-gradient-to-br from-blue-400  via-red-300 to-purple-400 flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-2">
          Register
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Create a new account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-gray-700 mb-1">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter username"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter full name"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter email"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter password"
              required
            />
          </div>

          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={handleReset}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              
            >
              clean
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default Edit;

