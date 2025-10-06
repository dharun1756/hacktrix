// src/Login.jsx
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('student');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Simple authentication logic - in real app, this would be API call
    if (username && password) {
      // Mock user data based on user type
      const userData = {
        username,
        role: userType, // Changed from userType to role to match App.jsx
        name: username === 'admin' ? 'Admin User' : 
              username === 'staff' ? 'Staff Member' : 
              'Student User',
        id: username === 'admin' ? 'ADM001' : 
            username === 'staff' ? 'STF001' : 
            'STU001'
      };

      // Use login from AuthContext
      login(userData);
    } else {
      setError('Please enter both username and password');
    }
  };

  const handleGoogleSignIn = () => {
    // TODO: Add Google Sign-In logic here
    alert('Google Sign-In clicked');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-darkblack-400 to-white-300">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Welcome to the Portal!😊</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-2">Login As</label>
            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
            >
              <option value="student">Student</option>
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          
          <div>
            <label className="block text-gray-700">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
              placeholder="Enter your username"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200"
              placeholder="Enter your password"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200 font-semibold"
          >
            Login
          </button>
        </form>
        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-2 text-gray-500">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div>
        <button
          onClick={handleGoogleSignIn}
          className="flex items-center justify-center w-full border py-2 rounded-lg hover:bg-gray-100 transition duration-200 font-semibold"
        >
          <span className="mr-2 text-lg">🔍</span> Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Login;