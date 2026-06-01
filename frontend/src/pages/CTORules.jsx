import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CTORules = () => {
  const navigate = useNavigate();
  const [activeSize, setActiveSize] = useState('Small');

  const rules = {
    Small: {
      waterLimit: 500,
      minReuse: 20,
      dischargeLimit: 100,
      dos: [
        'Maintain daily water usage below 500 KL',
        'Ensure minimum 20% water reuse daily',
        'Keep wastewater discharge below 100 KL',
        'Maintain water usage logbook daily',
        'Install water meters at all entry points',
        'Submit monthly water usage report to authorities',
        'Treat wastewater before discharge',
        'Conduct quarterly water audit',
      ],
      donts: [
        'Do not discharge untreated wastewater',
        'Do not exceed 500 KL daily water consumption',
        'Do not reuse less than 20% of water',
        'Do not mix industrial waste with water',
        'Do not ignore water meter readings',
        'Do not discharge above 100 KL per day',
        'Do not skip monthly compliance reports',
        'Do not use water for non-essential purposes',
      ]
    },
    Medium: {
      waterLimit: 2000,
      minReuse: 30,
      dischargeLimit: 400,
      dos: [
        'Maintain daily water usage below 2000 KL',
        'Ensure minimum 30% water reuse daily',
        'Keep wastewater discharge below 400 KL',
        'Install automated water monitoring system',
        'Maintain water treatment plant properly',
        'Submit weekly water usage report',
        'Conduct water recycling program',
        'Train staff on water conservation',
      ],
      donts: [
        'Do not discharge untreated wastewater',
        'Do not exceed 2000 KL daily consumption',
        'Do not reuse less than 30% of water',
        'Do not bypass water treatment plant',
        'Do not discharge above 400 KL per day',
        'Do not skip weekly compliance reports',
        'Do not use groundwater without permission',
        'Do not ignore water quality standards',
      ]
    },
    Large: {
      waterLimit: 10000,
      minReuse: 40,
      dischargeLimit: 1000,
      dos: [
        'Maintain daily water usage below 10000 KL',
        'Ensure minimum 40% water reuse daily',
        'Keep wastewater discharge below 1000 KL',
        'Install real time water monitoring system',
        'Maintain dedicated water management team',
        'Submit daily water usage report to CPCB',
        'Implement Zero Liquid Discharge system',
        'Conduct monthly water conservation audit',
      ],
      donts: [
        'Do not discharge untreated wastewater',
        'Do not exceed 10000 KL daily consumption',
        'Do not reuse less than 40% of water',
        'Do not bypass ZLD system',
        'Do not discharge above 1000 KL per day',
        'Do not skip daily compliance reports',
        'Do not use water without proper metering',
        'Do not ignore CPCB guidelines',
      ]
    }
  };

  const active = rules[activeSize];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900 p-6">
      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <div className="mb-4">
          <button
            onClick={() => navigate(-1)}
            className="bg-white bg-opacity-10 border border-cyan-500 border-opacity-40 text-cyan-400 px-4 py-2 rounded-xl text-sm font-bold hover:bg-opacity-20 transition-all">
            ← Back
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📋</div>
          <h1 className="text-3xl font-extrabold text-white">
            CTO Rules & Regulations
          </h1>
          <p className="text-blue-300 mt-2">
            Consent to Operate compliance guidelines by company size
          </p>
        </div>

        {/* CTO Limits Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { size: 'Small', waterLimit: 500, minReuse: 20, dischargeLimit: 100 },
            { size: 'Medium', waterLimit: 2000, minReuse: 30, dischargeLimit: 400 },
            { size: 'Large', waterLimit: 10000, minReuse: 40, dischargeLimit: 1000 },
          ].map((item) => (
            <div
              key={item.size}
              onClick={() => setActiveSize(item.size)}
              className={`rounded-2xl p-5 cursor-pointer border transition-all ${
                activeSize === item.size
                  ? 'bg-cyan-500 bg-opacity-30 border-cyan-400 scale-105'
                  : 'bg-white bg-opacity-10 border-cyan-500 border-opacity-30 hover:bg-opacity-20'
              }`}>
              <h3 className="text-white font-bold text-lg mb-3">
                {item.size} Industry
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-blue-300 text-sm">💧 Water Limit</span>
                  <span className="text-cyan-400 font-bold text-sm">{item.waterLimit} KL/day</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-300 text-sm">♻️ Min Reuse</span>
                  <span className="text-green-400 font-bold text-sm">{item.minReuse}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-300 text-sm">🚰 Discharge</span>
                  <span className="text-red-400 font-bold text-sm">Max {item.dischargeLimit} KL</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Do's and Don'ts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Do's */}
          <div className="bg-green-500 bg-opacity-10 border border-green-500 border-opacity-40 rounded-3xl p-6">
            <h3 className="text-green-400 font-bold text-xl mb-4">
              ✅ DO's — {activeSize} Industry
            </h3>
            <div className="space-y-3">
              {active.dos.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">✓</span>
                  <p className="text-green-200 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Don'ts */}
          <div className="bg-red-500 bg-opacity-10 border border-red-500 border-opacity-40 rounded-3xl p-6">
            <h3 className="text-red-400 font-bold text-xl mb-4">
              ❌ DON'Ts — {activeSize} Industry
            </h3>
            <div className="space-y-3">
              {active.donts.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-red-400 mt-1">✗</span>
                  <p className="text-red-200 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Authority Info */}
        <div className="mt-6 bg-white bg-opacity-10 border border-cyan-500 border-opacity-30 rounded-3xl p-6">
          <h3 className="text-white font-bold text-lg mb-4">
            🏛️ Regulatory Authorities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'CPCB', full: 'Central Pollution Control Board', role: 'National water standards' },
              { name: 'SPCB', full: 'State Pollution Control Board', role: 'State level CTO issuing' },
              { name: 'MoEF', full: 'Ministry of Environment', role: 'Environmental regulations' },
            ].map((auth, index) => (
              <div key={index} className="bg-white bg-opacity-10 rounded-2xl p-4">
                <h4 className="text-cyan-400 font-bold">{auth.name}</h4>
                <p className="text-blue-200 text-xs mt-1">{auth.full}</p>
                <p className="text-blue-300 text-xs mt-1">📌 {auth.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CTORules;