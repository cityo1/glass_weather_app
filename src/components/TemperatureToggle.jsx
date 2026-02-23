import React from 'react';

const TemperatureToggle = ({ units, toggleUnit }) => {
  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-1 shadow-lg">
      <div className="flex items-center">
        <button
          onClick={toggleUnit}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${units === 'C' ? 'bg-white text-blue-600 shadow-lg transform scale-105' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
        >
          °C
        </button>
        <button
          onClick={toggleUnit}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${units === 'F' ? 'bg-white text-blue-600 shadow-lg transform scale-105' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
        >
          °F
        </button>
      </div>
    </div>
  );
};

export default TemperatureToggle;
