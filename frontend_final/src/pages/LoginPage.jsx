import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login({ email, password });
      localStorage.setItem('token', response.data.access_token);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Branding Panel */}
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gradient-to-tr from-primary to-indigo-800 p-12">
        <div className="text-white text-center max-w-md">
          <h1 className="text-5xl font-extrabold mb-4 leading-tight">ProjectFlow</h1>
          <p className="text-lg text-indigo-200">
            Your all-in-one solution for project and task management. Streamline your workflow and boost productivity.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-text-primary">Welcome Back!</h2>
            <p className="text-text-secondary mt-2">Please sign in to continue.</p>
          </div>
          <form onSubmit={handleSubmit} className="bg-card p-8 rounded-2xl shadow-xl">
            <div className="mb-6">
              <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="email">
                Email Address
              </label>
              <input
                className="w-full px-4 py-3 text-text-primary bg-background border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="password">
                Password
              </label>
              <input
                className="w-full px-4 py-3 text-text-primary bg-background border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="flex items-center justify-center">
              <button
                className="w-full bg-primary hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-all duration-300 transform hover:scale-105"
                type="submit"
              >
                Sign In
              </button>
            </div>
          </form>
          <p className="text-center text-text-secondary text-sm mt-6">
            Don't have an account?{
              " "
            }
            <Link to="/register" className="font-bold text-primary hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
