import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import API from '../api';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post('/auth/login', formData);
      login(res.data.user, res.data.token);
      toast.success('✅ Login Successful!');
      if (res.data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || '❌ Login failed!');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900 flex items-center justify-center px-4">

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-cyan-500 opacity-10 rounded-full -top-20 -left-20 animate-pulse"></div>
        <div className="absolute w-80 h-80 bg-blue-500 opacity-10 rounded-full bottom-10 right-10 animate-pulse"></div>
      </div>

      {/* Card */}
      <div className="relative z-10 bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-3xl p-8 w-full max-w-md shadow-2xl">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🔐</div>
          <h1 className="text-3xl font-extrabold text-white">Welcome Back!</h1>
          <p className="text-blue-300 mt-2">Login to your industry account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-blue-200 text-sm font-semibold mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-blue-200 text-sm font-semibold mb-1 block">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 rounded-xl text-lg shadow-lg hover:shadow-cyan-500/50 hover:-translate-y-1 transition-all duration-300 mt-2">
            {loading ? '⏳ Logging in...' : '🔐 Login'}
          </button>
        </form>

        {/* Admin Note */}
        <div className="mt-4 p-3 bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-30 rounded-xl">
          <p className="text-yellow-300 text-sm text-center">
            🔑 Admin? Use your admin credentials to access admin panel!
          </p>
        </div>

        {/* Signup Link */}
        <p className="text-center text-blue-300 mt-6">
          Don't have an account?{' '}
          <span
            onClick={() => navigate('/signup')}
            className="text-cyan-400 font-bold cursor-pointer hover:underline">
            Register here
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;