import React, { useState, useEffect } from 'react';
import instance from '../api/axios';
import { Link } from 'react-router-dom';

function Report() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await instance.get('/api/user'); 
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };
const deleteUser = async (id) => {
    try {
      await instance.delete(`/api/user/${id}`);
      fetchUsers(); 
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };


  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen bg-gradient-to-r from-red-300 via-green-400 to-gray-400">
      <h1 className="text-2xl font-bold mb-4 text-center underline">
        Report of All Registered Users
      </h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow shadow-black rounded">
          <thead className="bg-gray-600 text-white">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Username</th>
              <th className="border p-2">Full Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Password</th>
               <th className="border p-2">Action</th>
            </tr>
    
          </thead>

          <tbody className="text-gray-700">
        
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="border p-2">{user.id}</td>
                  <td className="border p-2">{user.username}</td>
                  <td className="border p-2">{user.fullname}</td>
                  <td className="border p-2">{user.email}</td>
                  <td className="border p-2">{user.password}</td>
                  <td className="border p-2">

                    <Link to={`/edit/${user.id}`} className="text-blue-500 hover:bg-red-200 mr-2">Edit</Link>        
                    <button onClick={() => deleteUser(user.id)} className="text-red-500 hover:bg-yellow-200">Delete</button>
                  </td>

                   
                </tr>

                
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Report;