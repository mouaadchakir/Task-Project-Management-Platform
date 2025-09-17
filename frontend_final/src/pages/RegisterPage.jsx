import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password_confirmation, setPasswordConfirmation] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await register({ name, email, password, password_confirmation });
      localStorage.setItem('token', response.data.access_token);
      navigate('/dashboard');
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-md w-full bg-card p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-text-primary mb-8">Create Your Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="name">
              Full Name
            </label>
            <input
              className="w-full px-4 py-3 text-text-primary bg-background border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              id="name"
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              className="w-full px-4 py-3 text-text-primary bg-background border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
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
              className="w-full px-4 py-3 text-text-primary bg-background border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              id="password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="password-confirm">
              Confirm Password
            </label>
            <input
              className="w-full px-4 py-3 text-text-primary bg-background border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              id="password-confirm"
              type="password"
              placeholder="Confirm your password"
              value={password_confirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center justify-center">
            <button
              className="w-full bg-primary hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-all duration-300 transform hover:scale-105"
              type="submit"
            >
              Create Account
            </button>
          </div>
        </form>
        <p className="text-center text-text-secondary text-sm mt-6">
          Already have an account?{
            " "
          }
          <Link to="/login" className="font-bold text-primary hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
