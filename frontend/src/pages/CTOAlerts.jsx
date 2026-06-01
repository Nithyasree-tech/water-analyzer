import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api';

const CTOAlerts = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');

  const fetchData = async () => {
    try {
      const res = await API.get('/water/mydata');
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  // eslint-disable-next-line
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchData();
  }, [user]);

  const filteredData = filter === 'ALL'
    ? data
    : data.filter(d => d.riskLevel === filter);

  const safeCount = data.filter(d => d.riskLevel === 'SAFE').length;
  const warningCount = data.filter(d => d.riskLevel === 'WARNING').length;
  const dangerCount = data.filter(d => d.riskLevel === 'DANGER').length;

  const getRiskBg = (risk) => {
    if (risk === 'SAFE') return 'bg-green-500 bg-opacity-20 border-green-500';
    if (risk === 'WARNING') return 'bg-yellow-500 bg-opacity-20 border-yellow-500';
    return 'bg-red-500 bg-opacity-20 border-red-500';
  };

  const getRiskColor = (risk) => {
    if (risk === 'SAFE') return 'text-green-400';
    if (risk === 'WARNING') return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRiskIcon = (risk) => {
    if (risk === 'SAFE') return '✅';
    if (risk === 'WARNING') return '⚠️';
    return '🚨';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900 p-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
       <div className="mb-4">
  <button
    onClick={() => navigate(-1)}
    className="bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 text-cyan-400 px-4 py-2 rounded-xl text-sm font-bold hover:bg-opacity-20 transition-all">
    ← Back
  </button>
</div>
<div className="text-center mb-8">
  <div className="text-5xl mb-3">⚠️</div>
  <h1 className="text-3xl font-extrabold text-white">
    CTO Alerts & Violations
  </h1>
  <p className="text-blue-300 mt-2">
    Track your water usage compliance history
  </p>
</div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-500 bg-opacity-20 border border-green-500 border-opacity-40 rounded-2xl p-5 text-center">
            <div className="text-4xl font-extrabold text-green-400">{safeCount}</div>
            <div className="text-green-300 font-semibold mt-1">✅ Safe Records</div>
          </div>
          <div className="bg-yellow-500 bg-opacity-20 border border-yellow-500 border-opacity-40 rounded-2xl p-5 text-center">
            <div className="text-4xl font-extrabold text-yellow-400">{warningCount}</div>
            <div className="text-yellow-300 font-semibold mt-1">⚠️ Warning Records</div>
          </div>
          <div className="bg-red-500 bg-opacity-20 border border-red-500 border-opacity-40 rounded-2xl p-5 text-center">
            <div className="text-4xl font-extrabold text-red-400">{dangerCount}</div>
            <div className="text-red-300 font-semibold mt-1">🚨 Danger Records</div>
          </div>
        </div>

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

        {/* Alerts List */}
        {loading ? (
          <p className="text-blue-300 text-center py-8">⏳ Loading alerts...</p>
        ) : filteredData.length === 0 ? (
          <div className="text-center py-8">
  <div className="text-5xl mb-3">🔍</div>
  <p className="text-blue-300 text-lg">No records found!</p>
  <p className="text-blue-400 text-sm mt-2">
    No {filter === 'ALL' ? '' : filter.toLowerCase()} records available!
  </p>
</div>
        ) : (
          <div className="space-y-4">
            {filteredData.map((item, index) => (
              <div
                key={index}
                className={`border rounded-2xl p-5 ${getRiskBg(item.riskLevel)}`}>

                {/* Top Row */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-white font-bold text-lg">
                      {getRiskIcon(item.riskLevel)} {item.industryName}
                    </h3>
                    <p className="text-blue-300 text-sm">
                      {new Date(item.date).toLocaleDateString()} | {item.companySize} Industry
                    </p>
                  </div>
                  <span className={`text-xl font-extrabold ${getRiskColor(item.riskLevel)}`}>
                    {item.ctoStatus}
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="bg-white bg-opacity-10 rounded-xl p-3 text-center">
                    <p className="text-blue-300 text-xs">Consumed</p>
                    <p className="text-white font-bold">{item.totalWaterConsumed} KL</p>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-xl p-3 text-center">
                    <p className="text-blue-300 text-xs">Reused</p>
                    <p className="text-cyan-400 font-bold">{item.reusePercentage}%</p>
                  </div>
                  <div className="bg-white bg-opacity-10 rounded-xl p-3 text-center">
                    <p className="text-blue-300 text-xs">Discharge</p>
                    <p className="text-white font-bold">{item.wastewaterDischarge} KL</p>
                  </div>
                </div>

                {/* AI Prediction */}
                <div className="bg-white bg-opacity-10 rounded-xl p-3 mb-3">
                  <p className="text-white text-sm font-bold mb-1">🤖 AI Prediction:</p>
                  <p className="text-cyan-300 text-sm">{item.aiPrediction}</p>
                </div>

                {/* AI Suggestion */}
                {item.aiSuggestion && (
                  <div className="bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-30 rounded-xl p-3 mb-3">
                    <p className="text-yellow-300 text-sm">💡 {item.aiSuggestion}</p>
                  </div>
                )}

                {/* Violations */}
                {item.violations?.length > 0 && (
                  <div className="bg-red-500 bg-opacity-10 rounded-xl p-3">
                    <p className="text-red-400 font-bold text-sm mb-1">
                      ⚠️ Violations Found:
                    </p>
                    {item.violations.map((v, i) => (
                      <p key={i} className="text-red-300 text-xs mb-1">• {v}</p>
                    ))}
                  </div>
                )}

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default CTOAlerts;