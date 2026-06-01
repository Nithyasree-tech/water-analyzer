import React,{useEffect} from 'react';

const AlertModal = ({ isOpen, onClose, riskLevel, violations, aiPrediction, aiSuggestion }) => {

  useEffect(() => {
    if (isOpen && riskLevel === 'DANGER') {
      // Create alert sound
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

      const playBeep = (startTime) => {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(880, startTime);
        gainNode.gain.setValueAtTime(0.3, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.4);
      };

      // Play 3 beeps
      playBeep(audioCtx.currentTime);
      playBeep(audioCtx.currentTime + 0.5);
      playBeep(audioCtx.currentTime + 1.0);
    }
  }, [isOpen, riskLevel]);

  if (!isOpen) return null;
  const getModalStyle = () => {
    if (riskLevel === 'SAFE') return 'border-green-500 bg-green-500';
    if (riskLevel === 'WARNING') return 'border-yellow-500 bg-yellow-500';
    return 'border-red-500 bg-red-500';
  };

  const getIcon = () => {
    if (riskLevel === 'SAFE') return '✅';
    if (riskLevel === 'WARNING') return '⚠️';
    return '🚨';
  };

  const getTitle = () => {
    if (riskLevel === 'SAFE') return 'Water Usage is Compliant!';
    if (riskLevel === 'WARNING') return 'Warning! Unusual Usage Detected!';
    return 'ILLEGAL! CTO Limit Violated!';
  };

  const getTextColor = () => {
    if (riskLevel === 'SAFE') return 'text-green-400';
    if (riskLevel === 'WARNING') return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`relative z-10 bg-blue-950 border-2 ${getModalStyle()} bg-opacity-20 rounded-3xl p-8 w-full max-w-md shadow-2xl`}>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-blue-300 hover:text-white text-xl font-bold">
          ✕
        </button>

        {/* Icon */}
        <div className="text-center mb-4">
          <div className="text-6xl animate-bounce">{getIcon()}</div>
        </div>

        {/* Title */}
        <h2 className={`text-2xl font-extrabold text-center mb-4 ${getTextColor()}`}>
          {getTitle()}
        </h2>

        {/* AI Prediction */}
        <div className="bg-white bg-opacity-10 rounded-2xl p-4 mb-4">
          <p className="text-white text-sm text-center font-bold mb-1">
            🤖 AI Prediction:
          </p>
          <p className="text-cyan-300 text-sm text-center">
            {aiPrediction}
          </p>
        </div>

        {/* AI Suggestion */}
        {aiSuggestion && (
          <div className="bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-30 rounded-2xl p-4 mb-4">
            <p className="text-yellow-300 text-sm text-center">
              💡 {aiSuggestion}
            </p>
          </div>
        )}

        {/* Violations */}
        {violations?.length > 0 && (
          <div className="bg-red-500 bg-opacity-10 border border-red-500 border-opacity-30 rounded-2xl p-4 mb-4">
            <p className="text-red-400 font-bold text-sm mb-2">
              ⚠️ Violations Found:
            </p>
            {violations.map((v, i) => (
              <p key={i} className="text-red-300 text-xs mb-1">• {v}</p>
            ))}
          </div>
        )}

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 rounded-xl hover:-translate-y-1 transition-all">
          OK Got It! 👍
        </button>

      </div>
    </div>
  );
};

export default AlertModal;