import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import API from '../api';

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    industryName: '',
    industryType: '',
    companySize: '',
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
      const res = await API.post('/auth/signup', formData);
      login(res.data.user, res.data.token);
      toast.success('✅ Registration Successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || '❌ Signup failed!');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900 flex items-center justify-center px-4">

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-cyan-500 opacity-10 rounded-full -top-20 -left-20 animate-pulse"></div>
        <div className="absolute w-80 h-80 bg-blue-500 opacity-10 rounded-full bottom-10 right-10 animate-pulse"></div>
      </div>

      <div className="relative z-10 bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-3xl p-8 w-full max-w-md shadow-2xl">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🏭</div>
          <h1 className="text-3xl font-extrabold text-white">Register Industry</h1>
          <p className="text-blue-300 mt-2">Create your industry account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-blue-200 text-sm font-semibold mb-1 block">Industry Name</label>
            <input
              type="text"
              name="industryName"
              placeholder="Enter industry name"
              value={formData.industryName}
              onChange={handleChange}
              required
              className="w-full bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-blue-200 text-sm font-semibold mb-1 block">Industry Type</label>
            <select
              name="industryType"
              value={formData.industryType}
              onChange={handleChange}
              required
              className="w-full bg-blue-900 border border-cyan-500 border-opacity-40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400">
              <option value="">Select Industry Type</option>
              <option value="Textile">Textile</option>
              <option value="Chemical">Chemical</option>
              <option value="Food Processing">Food Processing</option>
              <option value="Pharmaceutical">Pharmaceutical</option>
              <option value="Paper">Paper</option>
              <option value="Steel">Steel</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="text-blue-200 text-sm font-semibold mb-1 block">Company Size</label>
            <select
              name="companySize"
              value={formData.companySize}
              onChange={handleChange}
              required
              className="w-full bg-blue-900 border border-cyan-500 border-opacity-40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400">
              <option value="">Select Company Size</option>
              <option value="Small">Small (up to 500 KL/day)</option>
              <option value="Medium">Medium (up to 2000 KL/day)</option>
              <option value="Large">Large (up to 10000 KL/day)</option>
            </select>
          </div>

          <div>
            <label className="text-blue-200 text-sm font-semibold mb-1 block">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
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
              placeholder="Enter password"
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
            {loading ? '⏳ Registering...' : '🏭 Register Industry'}
          </button>

        </form>

        <p className="text-center text-blue-300 mt-6">
          Already have an account?{' '}
          <span
            onClick={() => navigate('/login')}
            className="text-cyan-400 font-bold cursor-pointer hover:underline">
            Login here
          </span>
        </p>

      </div>
    </div>
  );
};

export default Signup;