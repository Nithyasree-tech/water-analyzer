import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import API from '../api';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';

const AdminPanel = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  const fetchAllData = async () => {
    try {
      const res = await API.get('/water/all');
      setData(res.data);
    } catch (error) {
      toast.error('❌ Error fetching data!');
    }
    setLoading(false);
  };

  // eslint-disable-next-line
  useEffect(() => {
    if (!user || user?.role !== 'admin') {
      toast.error('❌ Admin access only!');
      navigate('/login');
      return;
    }
    fetchAllData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRiskBadge = (risk) => {
    if (risk === 'SAFE') return 'bg-green-500 bg-opacity-20 text-green-400 border border-green-500';
    if (risk === 'WARNING') return 'bg-yellow-500 bg-opacity-20 text-yellow-400 border border-yellow-500';
    return 'bg-red-500 bg-opacity-20 text-red-400 border border-red-500';
  };

  const filteredData = filter === 'ALL'
    ? data
    : data.filter(d => d.riskLevel === filter);

  const safeCount = data.filter(d => d.riskLevel === 'SAFE').length;
  const warningCount = data.filter(d => d.riskLevel === 'WARNING').length;
  const dangerCount = data.filter(d => d.riskLevel === 'DANGER').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900">

      

      <div className="p-6 max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-6">
  <button
    onClick={() => navigate(-1)}
    className="mb-4 bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 text-cyan-400 px-4 py-2 rounded-xl text-sm font-bold hover:bg-opacity-20 transition-all">
    ← Back
  </button>
  <h2 className="text-2xl font-bold text-white">Admin Dashboard 👨‍💼</h2>
  <p className="text-blue-300">Monitor all industries CTO compliance</p>
</div>
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-500 bg-opacity-20 border border-green-500 border-opacity-40 rounded-2xl p-5 text-center">
            <div className="text-4xl font-extrabold text-green-400">{safeCount}</div>
            <div className="text-green-300 font-semibold mt-1">✅ Compliant Industries</div>
          </div>
          <div className="bg-yellow-500 bg-opacity-20 border border-yellow-500 border-opacity-40 rounded-2xl p-5 text-center">
            <div className="text-4xl font-extrabold text-yellow-400">{warningCount}</div>
            <div className="text-yellow-300 font-semibold mt-1">⚠️ Warning Industries</div>
          </div>
          <div className="bg-red-500 bg-opacity-20 border border-red-500 border-opacity-40 rounded-2xl p-5 text-center">
            <div className="text-4xl font-extrabold text-red-400">{dangerCount}</div>
            <div className="text-red-300 font-semibold mt-1">🚨 Illegal Industries</div>
          </div>
        </div>

        {/* Chart */}
        {data.length > 0 && (
          <div className="bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-3xl p-6 mb-6">
            <h3 className="text-xl font-bold text-white mb-4">📊 Water Usage Overview</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data.slice(0, 10)}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="industryName" stroke="#a0c4d8" tick={{ fontSize: 11 }} />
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

        {/* Filter Buttons */}
        <div className="flex gap-3 mb-4 flex-wrap">
          {['ALL', 'SAFE', 'WARNING', 'DANGER'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                filter === f
                  ? 'bg-cyan-500 text-white'
                  : 'bg-white bg-opacity-10 text-blue-300 hover:bg-opacity-20'
              }`}>
              {f === 'ALL' ? '📋 All'
                : f === 'SAFE' ? '✅ Safe'
                : f === 'WARNING' ? '⚠️ Warning'
                : '🚨 Danger'}
            </button>
          ))}
        </div>

        {/* Data Table */}
        <div className="bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-3xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">🏭 All Industries Data</h3>

          {loading ? (
            <p className="text-blue-300 text-center py-8">⏳ Loading data...</p>
          ) : filteredData.length === 0 ? (
            <p className="text-blue-300 text-center py-8">No data found!</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-cyan-500 border-opacity-30">
                    <th className="text-blue-300 text-left py-3 px-3">Industry</th>
                    <th className="text-blue-300 text-left py-3 px-3">Size</th>
                    <th className="text-blue-300 text-left py-3 px-3">Consumed</th>
                    <th className="text-blue-300 text-left py-3 px-3">Reused</th>
                    <th className="text-blue-300 text-left py-3 px-3">Reuse %</th>
                    <th className="text-blue-300 text-left py-3 px-3">Discharge</th>
                    <th className="text-blue-300 text-left py-3 px-3">Status</th>
                    <th className="text-blue-300 text-left py-3 px-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-white border-opacity-5 hover:bg-white hover:bg-opacity-5">
                      <td className="text-white py-3 px-3 font-semibold">{item.industryName}</td>
                      <td className="text-blue-300 py-3 px-3">{item.companySize}</td>
                      <td className="text-blue-300 py-3 px-3">{item.totalWaterConsumed} KL</td>
                      <td className="text-blue-300 py-3 px-3">{item.waterReused} KL</td>
                      <td className="text-cyan-400 py-3 px-3 font-bold">{item.reusePercentage}%</td>
                      <td className="text-blue-300 py-3 px-3">{item.wastewaterDischarge} KL</td>
                      <td className="py-3 px-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getRiskBadge(item.riskLevel)}`}>
                          {item.riskLevel}
                        </span>
                      </td>
                      <td className="text-blue-300 py-3 px-3">
                        {new Date(item.date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AdminPanel;