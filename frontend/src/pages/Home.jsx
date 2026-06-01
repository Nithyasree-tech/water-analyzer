import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Animated Circles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-cyan-500 opacity-10 rounded-full -top-20 -left-20 animate-pulse"></div>
        <div className="absolute w-80 h-80 bg-blue-500 opacity-10 rounded-full bottom-10 right-10 animate-pulse"></div>
        <div className="absolute w-60 h-60 bg-cyan-300 opacity-5 rounded-full top-1/2 left-1/2 animate-ping"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">

        {/* Logo */}
        <div className="text-8xl mb-4 animate-bounce">💧</div>

        {/* Title */}
        <h1 className="text-5xl font-extrabold text-white mb-2 drop-shadow-lg">
          AI-Enabled Water Reuse
        </h1>
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">
          & CTO Compliance Analyzer
        </h2>
        <p className="text-blue-200 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Smart water management system for industries. Monitor water usage, 
          calculate reuse percentage and ensure CTO compliance automatically using AI.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
  { icon: '💧', title: 'Water Analysis', desc: 'Analyze water usage', path: '/dashboard' },
  { icon: '⚠️', title: 'CTO Alerts', desc: 'View violations history', path: '/cto-alerts' },
  { icon: '📋', title: 'CTO Rules', desc: 'View compliance limits', path: '/cto-rules' },
  { icon: '🏭', title: 'Industry Profile', desc: 'View your Profile & Score', path: '/profile' },
].map((feature, index) => (
  <div
    key={index}
    onClick={() => navigate(feature.path)}
    className="bg-white bg-opacity-10 backdrop-blur-md border border-cyan-500 border-opacity-30 rounded-2xl p-5 hover:-translate-y-2 transition-transform duration-300 cursor-pointer hover:border-cyan-400 hover:bg-opacity-20">
    <div className="text-3xl mb-2">{feature.icon}</div>
    <h3 className="text-white font-semibold text-sm">{feature.title}</h3>
    <p className="text-blue-300 text-xs mt-1">{feature.desc}</p>
  </div>
))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
  <button
    onClick={() => navigate('/signup')}
    className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg hover:shadow-cyan-500/50 hover:-translate-y-1 transition-all duration-300">
    🏭 Register Industry
  </button>
  <button
    onClick={() => navigate('/login')}
    className="border-2 border-cyan-400 text-cyan-400 font-bold py-4 px-10 rounded-full text-lg hover:bg-cyan-400 hover:text-white hover:-translate-y-1 transition-all duration-300">
    🔐 Industry Login
  </button>
</div>
      </div>
    </div>
  );
};

export default Home;