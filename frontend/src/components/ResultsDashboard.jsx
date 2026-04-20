import React from 'react';
import { motion } from 'framer-motion';
import { 
  RiMoneyDollarCircleLine, 
  RiPlantLine, 
  RiErrorWarningLine, 
  RiCheckDoubleLine,
  RiInformationLine,
  RiLightbulbLine,
  RiRainyLine,
  RiFlaskLine
} from 'react-icons/ri';

const ResultCard = ({ title, value, unit, icon, colorClass, subtitle, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl -mr-12 -mt-12 opacity-20 transition-opacity group-hover:opacity-40 bg-current ${colorClass}`} />
    
    <div className="flex justify-between items-start">
      <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${colorClass}`}>
        {icon}
      </div>
      {subtitle && <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">{subtitle}</span>}
    </div>
    
    <div className="flex flex-col gap-1">
      <p className="text-sm font-medium text-white/60">{title}</p>
      <h3 className="text-3xl font-black font-display tracking-tight">
        {value} <span className="text-sm font-normal text-white/30 uppercase ml-1 italic">{unit}</span>
      </h3>
    </div>
  </motion.div>
);

const AdviceList = ({ title, icon, items, type = 'default' }) => (
  <div className="flex flex-col gap-3">
    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/40 mb-1">
      {icon} {title}
    </h4>
    <div className="flex flex-col gap-2">
      {items.length > 0 ? items.map((item, i) => (
        <div key={i} className={`p-3 rounded-lg border text-sm flex gap-3 ${
          type === 'risk' ? 'bg-red-500/10 border-red-500/20 text-red-200' :
          type === 'success' ? 'bg-leaf-500/10 border-leaf-500/20 text-leaf-200' :
          'bg-white/5 border-white/10 text-white/70'
        }`}>
          <div className="mt-0.5"><RiInformationLine className="text-lg opacity-60" /></div>
          {item}
        </div>
      )) : (
        <p className="text-sm text-white/30 italic">No specific advice available for these conditions.</p>
      )}
    </div>
  </div>
);

const ResultsDashboard = ({ results, recommendation, formData }) => {
  if (!results || !recommendation) return null;

  const riskColors = {
    low: 'text-leaf-400',
    medium: 'text-amber-400',
    high: 'text-red-400'
  };

  const riskDisplay = {
    low: { label: 'Good Stability', icon: <RiCheckDoubleLine className="text-2xl" />, tag: 'tag-green' },
    medium: { label: 'Moderate Caution', icon: <RiInformationLine className="text-2xl" />, tag: 'tag-yellow' },
    high: { label: 'Critical Alert', icon: <RiErrorWarningLine className="text-2xl" />, tag: 'tag-red' }
  };

  const currentRisk = riskDisplay[results.risk_level] || riskDisplay.low;

  return (
    <div className="flex flex-col gap-8">
      {/* Top Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ResultCard 
          title="Predicted Harvest"
          value={results.predicted_yield.toLocaleString()}
          unit="Tons"
          subtitle={results.model_used}
          icon={<RiPlantLine className="text-2xl" />}
          colorClass="text-leaf-400"
          delay={0.1}
        />
        <ResultCard 
          title="Estimated Gross Income"
          value={`$${results.income_estimate.toLocaleString()}`}
          unit="Price Index"
          subtitle={`at $${formData.market_price}/t`}
          icon={<RiMoneyDollarCircleLine className="text-2xl" />}
          colorClass="text-amber-400"
          delay={0.2}
        />
      </div>

      {/* Recommendations Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-8 flex flex-col gap-8 border-leaf-500/10 shadow-glow"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
           <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-leaf-500/10 text-leaf-400">
                <RiLightbulbLine className="text-4xl" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-2xl font-bold font-display">Optimization Advisor</h3>
                <p className="text-white/40 text-sm">Actionable insights from your {formData.crop_type} data</p>
              </div>
           </div>
           
           <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl border transition-colors ${
              results.risk_level === 'high' ? 'bg-red-500/10 border-red-500/20 shadow-red-500/10' :
              results.risk_level === 'medium' ? 'bg-amber-500/10 border-amber-500/20' :
              'bg-leaf-500/10 border-leaf-500/20 shadow-leaf-500/10 shadow-lg'
           }`}>
              {currentRisk.icon}
              <div className="flex flex-col">
                 <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${riskColors[results.risk_level]}`}>Environmental Risk</span>
                 <span className="font-bold text-white/90">{currentRisk.label}</span>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
           <div className="flex flex-col gap-6">
              <AdviceList 
                title="Sowing & Climate Strategy" 
                icon={<RiRainyLine className="text-white/30" />}
                items={[...recommendation.sowing_advice.issues, ...recommendation.sowing_advice.tips]} 
              />
              
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                 <h5 className="text-xs font-black text-white/40 uppercase tracking-widest">Why this advice?</h5>
                 {recommendation.explanation.map((e, idx) => (
                    <p key={idx} className="text-xs text-white/60 leading-relaxed">• {e}</p>
                 ))}
              </div>
           </div>

           <div className="flex flex-col gap-6">
              <div className="p-6 rounded-3xl bg-leaf-600/10 border border-leaf-500/20 relative overflow-hidden">
                 <div className="relative z-10 flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                       <span className="text-xs font-bold text-leaf-400 uppercase tracking-widest">Recommended Supplement</span>
                       <span className="text-[10px] px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 font-bold">PROFIT MAXIMIZER</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                       <span className="text-4xl font-black font-display text-white">
                         {recommendation.fertilizer_recommendation.optimal_fertilizer}
                       </span>
                       <span className="text-sm text-leaf-400 font-bold">KG / HECTARE</span>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">
                       Using this specific level of fertilizer is predicted to generate a profit of 
                       <span className="text-white font-bold mx-1">
                          ${recommendation.fertilizer_recommendation.expected_profit.toLocaleString()}
                       </span> 
                       under your current soil conditions.
                    </p>
                 </div>
                 {/* Decorative element */}
                 <div className="absolute -bottom-6 -right-6 text-9xl text-leaf-500/5 rotate-12">
                   <RiFlaskLine />
                 </div>
              </div>

              <div className="flex flex-col gap-2">
                 <div className="flex justify-between text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] px-1">
                    <span>Current Impact</span>
                    <span>Model Confidence</span>
                 </div>
                 <div className="flex gap-4">
                    <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                       <div className="h-full bg-leaf-500" style={{ width: '75%' }} />
                    </div>
                    <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                       <div className="h-full bg-amber-400" style={{ width: `${results.model_metrics.r2 * 100}%` }} />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ResultsDashboard;

