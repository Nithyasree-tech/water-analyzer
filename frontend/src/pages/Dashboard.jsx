import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import API from '../api';
import AlertModal from '../components/AlertModel';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    totalWaterConsumed: '',
    waterReused: '',
    wastewaterDischarge: ''
  });
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const fetchHistory = async () => {
    try {
      const res = await API.get('/water/mydata');
      setHistory(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // eslint-disable-next-line
useEffect(() => {
  if (!user) {
    navigate('/login');
    return;
  }
  fetchHistory();
// eslint-disable-next-line
}, [user]);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post('/water/add', {
        ...formData,
        industryName: user.industryName,
        companySize: user.companySize
      });
      setResult(res.data);
      setShowModal(true);
      fetchHistory();
      if (res.data.riskLevel === 'DANGER') {
        toast.error('🚨 ILLEGAL! CTO Limit Violated!');
      } else if (res.data.riskLevel === 'WARNING') {
        toast.warning('⚠️ WARNING! Unusual water usage detected!');
      } else {
        toast.success('✅ Water usage is compliant!');
      }
    } catch (error) {
      toast.error('❌ Error analyzing data!');
    }
    setLoading(false);
  };

  const getRiskColor = (risk) => {
    if (risk === 'SAFE') return 'text-green-400';
    if (risk === 'WARNING') return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRiskBg = (risk) => {
    if (risk === 'SAFE') return 'bg-green-500 bg-opacity-20 border-green-500';
    if (risk === 'WARNING') return 'bg-yellow-500 bg-opacity-20 border-yellow-500';
    return 'bg-red-500 bg-opacity-20 border-red-500';
  };

  const pieData = result ? [
    { name: 'Reused', value: parseFloat(result.reusePercentage) },
    { name: 'Not Reused', value: 100 - parseFloat(result.reusePercentage) }
  ] : [];

  const COLORS = ['#00d4ff', '#1e3a5f'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900">

      {/* Alert Modal */}
      <AlertModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        riskLevel={result?.riskLevel}
        violations={result?.violations}
        aiPrediction={result?.aiPrediction}
        aiSuggestion={result?.aiSuggestion}
      />

      <div className="p-6 max-w-6xl mx-auto">

        {/* Welcome */}
        <div className="mb-6">
  <button
    onClick={() => navigate(-1)}
    className="mb-4 bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 text-cyan-400 px-4 py-2 rounded-xl text-sm font-bold hover:bg-opacity-20 transition-all">
    ← Back
  </button>
  <h2 className="text-2xl font-bold text-white">
    Welcome, {user?.industryName}! 👋
  </h2>
  <p className="text-blue-300">
    Enter your water usage data for CTO compliance analysis
  </p>
</div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Input Form */}
          <div className="bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-3xl p-6">
            <h3 className="text-xl font-bold text-white mb-6">
              💧 Enter Water Usage Data
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="text-blue-200 text-sm font-semibold mb-1 block">
                  Total Water Consumed (KL/day)
                </label>
                <input
                  type="number"
                  name="totalWaterConsumed"
                  placeholder="e.g. 450"
                  value={formData.totalWaterConsumed}
                  onChange={handleChange}
                  required
                  className="w-full bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-blue-200 text-sm font-semibold mb-1 block">
                  Water Reused (KL/day)
                </label>
                <input
                  type="number"
                  name="waterReused"
                  placeholder="e.g. 200"
                  value={formData.waterReused}
                  onChange={handleChange}
                  required
                  className="w-full bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-blue-200 text-sm font-semibold mb-1 block">
                  Wastewater Discharge (KL/day)
                </label>
                <input
                  type="number"
                  name="wastewaterDischarge"
                  placeholder="e.g. 80"
                  value={formData.wastewaterDischarge}
                  onChange={handleChange}
                  required
                  className="w-full bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 rounded-xl px-4 py-3 text-white placeholder-blue-300 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 rounded-xl text-lg shadow-lg hover:shadow-cyan-500/50 hover:-translate-y-1 transition-all duration-300">
                {loading ? '⏳ Analyzing...' : '🔍 Analyze Water Usage'}
              </button>

            </form>
          </div>

          {/* Result */}
          {result && (
            <div className={`border rounded-3xl p-6 ${getRiskBg(result.riskLevel)}`}>
              <h3 className="text-xl font-bold text-white mb-4">
                📊 Analysis Result
              </h3>

              <div className="text-center mb-6">
                <div className={`text-6xl font-extrabold ${getRiskColor(result.riskLevel)}`}>
                  {result.riskLevel === 'SAFE' ? '✅' : result.riskLevel === 'WARNING' ? '⚠️' : '🚨'}
                </div>
                <div className={`text-3xl font-extrabold mt-2 ${getRiskColor(result.riskLevel)}`}>
                  {result.ctoStatus}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white bg-opacity-10 rounded-2xl p-3 text-center">
                  <p className="text-blue-300 text-xs">Reuse Percentage</p>
                  <p className="text-cyan-400 text-2xl font-bold">{result.reusePercentage}</p>
                </div>
                <div className="bg-white bg-opacity-10 rounded-2xl p-3 text-center">
                  <p className="text-blue-300 text-xs">CTO Limit</p>
                  <p className="text-cyan-400 text-2xl font-bold">
                    {result.rules?.dischargeLimit} KL
                  </p>
                </div>
              </div>

              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      dataKey="value">
                      {pieData.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white bg-opacity-10 rounded-2xl p-3 mt-2">
                <p className="text-white text-sm text-center font-bold">
                  🤖 AI Prediction:
                </p>
                <p className="text-cyan-300 text-sm text-center mt-1">
                  {result.aiPrediction}
                </p>
                {result.aiSuggestion && (
                  <div className="mt-2 p-2 bg-yellow-500 bg-opacity-20 rounded-xl">
                    <p className="text-yellow-300 text-xs text-center">
                      💡 {result.aiSuggestion}
                    </p>
                  </div>
                )}
              </div>

              {result.violations?.length > 0 && (
                <div className="mt-4">
                  <p className="text-red-400 font-bold text-sm mb-2">⚠️ Violations:</p>
                  {result.violations.map((v, i) => (
                    <p key={i} className="text-red-300 text-xs mb-1">• {v}</p>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

        {/* History Chart */}
        {history.length > 0 && (
          <div className="mt-6 bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-3xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">📈 Water Usage History</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={history.slice(0, 7).reverse()}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="date"
                  tickFormatter={(d) => new Date(d).toLocaleDateString()}
                  stroke="#a0c4d8"
                />
                <YAxis stroke="#a0c4d8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a3a5c', border: 'none', borderRadius: '10px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="totalWaterConsumed" fill="#00b4d8" name="Total Consumed" radius={[5, 5, 0, 0]} />
                <Bar dataKey="waterReused" fill="#00d4ff" name="Water Reused" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;