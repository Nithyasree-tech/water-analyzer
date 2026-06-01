import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api';

const Profile = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const res = await API.get('/water/mydata');
      setHistory(res.data);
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
    fetchHistory();
  }, [user]);

  // Calculate compliance score
  const safeCount = history.filter(d => d.riskLevel === 'SAFE').length;
  const warningCount = history.filter(d => d.riskLevel === 'WARNING').length;
  const dangerCount = history.filter(d => d.riskLevel === 'DANGER').length;
  const totalCount = history.length;

  const complianceScore = totalCount > 0
    ? Math.round(((safeCount * 100) + (warningCount * 50)) / totalCount)
    : 0;

  const getScoreColor = () => {
    if (complianceScore >= 80) return 'text-green-400';
    if (complianceScore >= 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreLabel = () => {
    if (complianceScore >= 80) return '✅ Excellent';
    if (complianceScore >= 50) return '⚠️ Needs Improvement';
    return '🚨 Critical';
  };

  const getCTORules = () => {
    const rules = {
      Small:  { waterLimit: 500,   minReuse: 20, dischargeLimit: 100 },
      Medium: { waterLimit: 2000,  minReuse: 30, dischargeLimit: 400 },
      Large:  { waterLimit: 10000, minReuse: 40, dischargeLimit: 1000 }
    };
    return rules[user?.companySize] || rules['Small'];
  };

  const rules = getCTORules();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900 p-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-4">
  <button
    onClick={() => navigate(-1)}
    className="bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 text-cyan-400 px-4 py-2 rounded-xl text-sm font-bold hover:bg-opacity-20 transition-all">
    ← Back
  </button>
</div>
<div className="text-center mb-8">
  <div className="text-5xl mb-3">👤</div>
  <h1 className="text-3xl font-extrabold text-white">
    Industry Profile
  </h1>
          <p className="text-blue-300 mt-2">
            Your industry details and compliance overview
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-3xl p-6 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-cyan-500 bg-opacity-30 rounded-full flex items-center justify-center text-3xl">
              🏭
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white">
                {user?.industryName}
              </h2>
              <p className="text-cyan-300">{user?.industryType} Industry</p>
              <p className="text-blue-300 text-sm">{user?.email}</p>
            </div>
          </div>

          {/* Industry Details */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white bg-opacity-10 rounded-2xl p-4 text-center">
              <p className="text-blue-300 text-xs mb-1">🏢 Company Size</p>
              <p className="text-white font-bold">{user?.companySize}</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-2xl p-4 text-center">
              <p className="text-blue-300 text-xs mb-1">🏭 Industry Type</p>
              <p className="text-white font-bold">{user?.industryType}</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-2xl p-4 text-center">
              <p className="text-blue-300 text-xs mb-1">📋 Total Submissions</p>
              <p className="text-cyan-400 font-bold text-xl">{totalCount}</p>
            </div>
          </div>
        </div>

        {/* Compliance Score */}
        <div className="bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-3xl p-6 mb-6">
          <h3 className="text-xl font-bold text-white mb-4">
            🏆 Compliance Score
          </h3>

          <div className="text-center mb-4">
            <div className={`text-6xl font-extrabold ${getScoreColor()}`}>
              {complianceScore}%
            </div>
            <p className={`text-xl font-bold mt-2 ${getScoreColor()}`}>
              {getScoreLabel()}
            </p>
          </div>

          {/* Score Bar */}
          <div className="w-full bg-white bg-opacity-10 rounded-full h-4 mb-4">
            <div
              className={`h-4 rounded-full transition-all duration-500 ${
                complianceScore >= 80
                  ? 'bg-green-500'
                  : complianceScore >= 50
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${complianceScore}%` }}>
            </div>
          </div>

          {/* Score Breakdown */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-green-500 bg-opacity-20 border border-green-500 border-opacity-40 rounded-2xl p-3 text-center">
              <p className="text-green-400 font-extrabold text-2xl">{safeCount}</p>
              <p className="text-green-300 text-xs">✅ Safe</p>
            </div>
            <div className="bg-yellow-500 bg-opacity-20 border border-yellow-500 border-opacity-40 rounded-2xl p-3 text-center">
              <p className="text-yellow-400 font-extrabold text-2xl">{warningCount}</p>
              <p className="text-yellow-300 text-xs">⚠️ Warning</p>
            </div>
            <div className="bg-red-500 bg-opacity-20 border border-red-500 border-opacity-40 rounded-2xl p-3 text-center">
              <p className="text-red-400 font-extrabold text-2xl">{dangerCount}</p>
              <p className="text-red-300 text-xs">🚨 Danger</p>
            </div>
          </div>
        </div>

        {/* CTO Limits */}
        <div className="bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-3xl p-6 mb-6">
          <h3 className="text-xl font-bold text-white mb-4">
            📋 Your CTO Limits
          </h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white bg-opacity-10 rounded-2xl p-4 text-center">
              <p className="text-blue-300 text-xs mb-1">💧 Water Limit</p>
              <p className="text-cyan-400 font-extrabold text-xl">{rules.waterLimit} KL</p>
              <p className="text-blue-300 text-xs">per day</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-2xl p-4 text-center">
              <p className="text-blue-300 text-xs mb-1">♻️ Min Reuse</p>
              <p className="text-green-400 font-extrabold text-xl">{rules.minReuse}%</p>
              <p className="text-blue-300 text-xs">minimum</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-2xl p-4 text-center">
              <p className="text-blue-300 text-xs mb-1">🚰 Max Discharge</p>
              <p className="text-red-400 font-extrabold text-xl">{rules.dischargeLimit} KL</p>
              <p className="text-blue-300 text-xs">per day</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 flex-wrap">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 rounded-xl hover:-translate-y-1 transition-all">
            💧 Add Water Data
          </button>
          <button
            onClick={() => navigate('/cto-alerts')}
            className="flex-1 bg-white bg-opacity-10 border border-cyan-500 text-cyan-400 font-bold py-4 rounded-xl hover:-translate-y-1 transition-all">
            ⚠️ View Alerts
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;