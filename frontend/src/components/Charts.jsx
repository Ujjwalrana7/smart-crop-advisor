import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';
import { RiInformationLine, RiFlaskLine } from 'react-icons/ri';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border-leaf-500/20 text-xs shadow-2xl">
        <p className="font-bold text-white/50 mb-1">Fertilizer: {label} kg/ha</p>
        <p className="text-leaf-400 font-black text-sm">Yield: {payload[0].value.toFixed(2)} t/ha</p>
      </div>
    );
  }
  return null;
};

const Charts = ({ whatIfData, currentFert }) => {
  if (!whatIfData || whatIfData.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-8 flex flex-col gap-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
         <div className="flex flex-col">
            <h3 className="text-xl font-bold font-display">Fertilizer vs Yield Analysis</h3>
            <p className="text-xs text-white/40 uppercase tracking-widest font-semibold italic">What-if simulation</p>
         </div>
         <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
               <div className="w-3 h-3 rounded-full bg-leaf-500/50 border border-leaf-400" />
               <span className="text-[10px] font-bold text-white/50">Predicted Yield Curve</span>
            </div>
            <div className="flex items-center gap-2">
               <div className="w-0.5 h-3 bg-amber-400/50" />
               <span className="text-[10px] font-bold text-white/50">Your Selection</span>
            </div>
         </div>
      </div>

      <div className="h-[350px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={whatIfData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2d9e2d" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#2d9e2d" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              dataKey="fertilizer" 
              stroke="rgba(255,255,255,0.3)" 
              fontSize={10}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Fertilizer (kg/ha)', position: 'insideBottom', offset: -5, fontSize: 10, fill: 'rgba(255,255,255,0.2)' }}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.3)" 
              fontSize={10}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Yield (t/ha)', angle: -90, position: 'insideLeft', fontSize: 10, fill: 'rgba(255,255,255,0.2)' }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(45,158,45,0.2)', strokeWidth: 1 }} />
            
            <Area 
              type="monotone" 
              dataKey="yield" 
              stroke="#4dbe4d" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorYield)" 
              animationDuration={1500}
            />
            
            {/* Current Selection Reference Line */}
            <ReferenceLine 
              x={currentFert} 
              stroke="#f59e0b" 
              strokeDasharray="5 5"
              label={{ value: 'Current', position: 'top', fill: '#f59e0b', fontSize: 10, fontWeight: 'bold' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-4 pt-8 border-t border-white/5">
         <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                  <RiInformationLine className="text-xl" />
               </div>
               <h4 className="text-sm font-bold">Understanding the Trend</h4>
            </div>
            <p className="text-xs text-white/50 leading-relaxed">
               The curve above illustrates the <span className="text-white">Law of Diminishing Returns</span> in agriculture. 
               Initially, adding fertilizer significantly boosts yield. However, past the optimal peak, 
               additional units provide less benefit and can eventually become toxic to the crop ecosystem.
            </p>
         </div>
         
         <div className="glass-card-dark p-4 flex items-center gap-6">
            <div className="flex-1 flex flex-col gap-1">
               <span className="text-[10px] text-white/40 font-bold uppercase tracking-wider">Historical Correlation</span>
               <span className="text-lg font-display font-bold">Rainfall vs Yield</span>
            </div>
            <div className="w-24 h-12 rounded-lg bg-leaf-500/10 flex items-center justify-center border border-leaf-500/20">
               <span className="text-leaf-400 font-black text-sm">92% MATCH</span>
            </div>
         </div>
      </div>
    </motion.div>
  );
};

export default Charts;

