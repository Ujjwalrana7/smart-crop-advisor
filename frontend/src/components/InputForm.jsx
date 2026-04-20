import React from 'react';
import { motion } from 'framer-motion';
import { RiSeedlingLine, RiRainyLine, RiTempHotLine, RiCompass3Line, RiFlaskLine, RiLoader4Line } from 'react-icons/ri';

const InputGroup = ({ label, icon, value, min, max, step = 1, unit, onChange }) => (
  <div className="flex flex-col gap-2">
    <div className="flex justify-between items-center px-1">
      <label className="text-sm font-medium text-white/80 flex items-center gap-2">
        {icon} {label}
      </label>
      <span className="text-leaf-400 font-bold tabular-nums">
        {value} <span className="text-[10px] text-white/40 uppercase tracking-wider">{unit}</span>
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="slider-track"
      style={{ '--val': `${((value - min) / (max - min)) * 100}%` }}
    />
  </div>
);

const InputForm = ({ formData, onChange, onPredict, loading }) => {
  const crops = ['Rice', 'Wheat', 'Corn', 'Sugarcane', 'Cotton'];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6 flex flex-col gap-8 sticky top-32"
    >
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-bold font-display">Farm Conditions</h3>
        <p className="text-xs text-white/40 uppercase tracking-widest font-semibold italic">Real-time parameters</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Crop Selection */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-white/80 flex items-center gap-2">
            <RiSeedlingLine /> Target Crop
          </label>
          <select
            value={formData.crop_type}
            onChange={(e) => onChange('crop_type', e.target.value)}
            className="input-glass appearance-none cursor-pointer"
          >
            {crops.map((c) => (
              <option key={c} value={c} className="bg-gray-900">{c}</option>
            ))}
          </select>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 gap-6">
          <InputGroup
            label="Annual Rainfall"
            icon={<RiRainyLine />}
            value={formData.rainfall}
            min={300}
            max={1500}
            unit="mm"
            onChange={(v) => onChange('rainfall', v)}
          />
          <InputGroup
            label="Avg Temperature"
            icon={<RiTempHotLine />}
            value={formData.temperature}
            min={15}
            max={45}
            unit="°C"
            onChange={(v) => onChange('temperature', v)}
          />

          <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-4">
             <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Soil Nutrients (N-P-K)</p>
             <InputGroup
                label="Nitrogen (N)"
                icon={<div className="w-1 h-1 rounded-full bg-blue-500" />}
                value={formData.N}
                min={20}
                max={120}
                unit="kg/ha"
                onChange={(v) => onChange('N', v)}
             />
             <InputGroup
                label="Phosphorus (P)"
                icon={<div className="w-1 h-1 rounded-full bg-purple-500" />}
                value={formData.P}
                min={10}
                max={80}
                unit="kg/ha"
                onChange={(v) => onChange('P', v)}
             />
             <InputGroup
                label="Potassium (K)"
                icon={<div className="w-1 h-1 rounded-full bg-red-500" />}
                value={formData.K}
                min={10}
                max={100}
                unit="kg/ha"
                onChange={(v) => onChange('K', v)}
             />
          </div>

          <InputGroup
            label="Fertilizer Usage"
            icon={<RiFlaskLine />}
            value={formData.fertilizer}
            min={50}
            max={300}
            unit="kg/ha"
            onChange={(v) => onChange('fertilizer', v)}
          />

          <div className="flex flex-col gap-2">
             <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                <RiCompass3Line /> Market Price (Expected)
             </label>
             <input
                type="number"
                value={formData.market_price}
                onChange={(e) => onChange('market_price', parseFloat(e.target.value))}
                className="input-glass"
                placeholder="Price per Tonne"
             />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-2">
         <label className="relative inline-flex items-center cursor-pointer">
            <input 
               type="checkbox" 
               className="sr-only peer" 
               checked={formData.use_rf}
               onChange={(e) => onChange('use_rf', e.target.checked)}
            />
            <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-leaf-500"></div>
            <span className="ml-3 text-xs font-medium text-white/60">Use Advanced AI (Random Forest)</span>
         </label>
      </div>

      <button
        onClick={onPredict}
        disabled={loading}
        className="btn-primary w-full flex items-center justify-center gap-2 py-4"
      >
        {loading ? (
          <>
            <RiLoader4Line className="animate-spin text-xl" />
            Generating Insight...
          </>
        ) : (
          <>
            Predict Yield & Recommendations
          </>
        )}
      </button>
    </motion.div>
  );
};

export default InputForm;

