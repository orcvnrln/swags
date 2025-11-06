import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';
import { TrendingUp, TrendingDown, Calendar, DollarSign, Percent, BarChart3 } from 'lucide-react';

// Mock data generator
const generatePerformanceData = (days) => {
  const data = [];
  let value = 100000;
  const today = new Date();
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Random walk with slight upward bias
    const change = (Math.random() - 0.45) * 2000;
    value += change;
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: Math.max(value, 50000),
      benchmark: 100000 + (days - i) * 150, // S&P500 benchmark
    });
  }
  
  return data;
};

const timeRanges = [
  { id: '1D', label: '1D', days: 1 },
  { id: '1W', label: '1W', days: 7 },
  { id: '1M', label: '1M', days: 30 },
  { id: '3M', label: '3M', days: 90 },
  { id: '1Y', label: '1Y', days: 365 },
  { id: 'ALL', label: 'ALL', days: 730 },
];

const PortfolioPerformanceChart = () => {
  const [selectedRange, setSelectedRange] = useState('1M');
  const [showBenchmark, setShowBenchmark] = useState(true);
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [showStats, setShowStats] = useState(true);

  const currentRange = timeRanges.find(r => r.id === selectedRange);
  const data = generatePerformanceData(currentRange.days);

  // Calculate stats
  const startValue = data[0]?.value || 0;
  const endValue = data[data.length - 1]?.value || 0;
  const change = endValue - startValue;
  const changePercent = ((change / startValue) * 100).toFixed(2);
  const isPositive = change >= 0;

  // Calculate additional stats
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const avgValue = data.reduce((sum, d) => sum + d.value, 0) / data.length;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const portfolioValue = payload[0].value;
      const benchmarkValue = payload[1]?.value;
      const diff = benchmarkValue ? ((portfolioValue / benchmarkValue - 1) * 100).toFixed(2) : 0;
      
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-lg p-4 shadow-2xl"
        >
          <p className="text-xs text-gray-400 mb-3 font-semibold">{payload[0].payload.date}</p>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-6">
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <DollarSign className="w-3 h-3" />
                Portfolio:
              </span>
              <span className="text-base font-bold text-green-400">
                ${portfolioValue.toLocaleString()}
              </span>
            </div>
            {showBenchmark && benchmarkValue && (
              <>
                <div className="flex items-center justify-between gap-6">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <BarChart3 className="w-3 h-3" />
                    S&P 500:
                  </span>
                  <span className="text-base font-bold text-blue-400">
                    ${benchmarkValue.toLocaleString()}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-700 flex items-center justify-between gap-6">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Percent className="w-3 h-3" />
                    Difference:
                  </span>
                  <span className={`text-sm font-bold ${diff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {diff >= 0 ? '+' : ''}{diff}%
                </span>
              </div>
              </>
            )}
          </div>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/40 backdrop-blur-sm border border-slate-800/30 rounded-2xl p-6 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-lg font-bold text-text-primary mb-1">Portfolio Performance</h3>
          <div className="flex items-baseline gap-3">
            <motion.span 
              className="text-2xl font-bold text-text-primary"
              key={endValue}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              ${endValue.toLocaleString()}
            </motion.span>
            <motion.span 
              className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-positive' : 'text-negative'}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {isPositive ? '+' : ''}{change.toLocaleString()} ({isPositive ? '+' : ''}{changePercent}%)
            </motion.span>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            {currentRange.label} performance vs S&P 500 benchmark
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowStats(!showStats)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              showStats
                ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                : 'bg-white/5 text-text-secondary border-transparent hover:bg-white/10'
            }`}
          >
            {showStats ? 'Hide' : 'Show'} Stats
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          onClick={() => setShowBenchmark(!showBenchmark)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
            showBenchmark
              ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
              : 'bg-white/5 text-text-secondary border-transparent hover:bg-white/10'
          }`}
        >
          {showBenchmark ? 'Hide' : 'Show'} Benchmark
          </motion.button>
        </div>
      </div>

      {/* Stats Cards */}
      <AnimatePresence>
        {showStats && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="grid grid-cols-3 gap-4 mb-6"
          >
            <motion.div 
              className="bg-white/5 rounded-lg p-3"
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-xs text-text-secondary mb-1">Peak Value</p>
              <p className="text-lg font-bold text-green-400">${maxValue.toLocaleString()}</p>
            </motion.div>
            <motion.div 
              className="bg-white/5 rounded-lg p-3"
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-xs text-text-secondary mb-1">Lowest Value</p>
              <p className="text-lg font-bold text-red-400">${minValue.toLocaleString()}</p>
            </motion.div>
            <motion.div 
              className="bg-white/5 rounded-lg p-3"
              whileHover={{ scale: 1.02 }}
            >
              <p className="text-xs text-text-secondary mb-1">Average</p>
              <p className="text-lg font-bold text-blue-400">${avgValue.toLocaleString()}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chart */}
      <motion.div 
        className="h-80 mb-4"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart 
            data={data}
            onMouseMove={(e) => {
              if (e && e.activePayload) {
                setHoveredPoint(e.activePayload[0]?.payload);
              }
            }}
            onMouseLeave={() => setHoveredPoint(null)}
          >
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={isPositive ? "#16C784" : "#EA3943"} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={isPositive ? "#16C784" : "#EA3943"} stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorBenchmark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4C6EF5" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#4C6EF5" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
            <XAxis 
              dataKey="date" 
              stroke="#9CA3AF" 
              tick={{ fontSize: 11 }}
              tickLine={false}
            />
            <YAxis 
              stroke="#9CA3AF" 
              tick={{ fontSize: 11 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#666', strokeWidth: 2 }} />
            
            {/* Reference line for start value */}
            <ReferenceLine 
              y={startValue} 
              stroke="#666" 
              strokeDasharray="3 3" 
              label={{ value: 'Start', position: 'insideTopRight', fill: '#666', fontSize: 10 }} 
            />
            
            {/* Benchmark Area */}
            {showBenchmark && (
              <Area 
                type="monotone" 
                dataKey="benchmark" 
                stroke="#4C6EF5" 
                strokeWidth={1.5}
                strokeDasharray="5 5"
                fillOpacity={1} 
                fill="url(#colorBenchmark)" 
                animationBegin={0}
                animationDuration={1000}
                animationEasing="ease-out"
              />
            )}
            
            {/* Portfolio Area */}
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke={isPositive ? "#16C784" : "#EA3943"} 
              strokeWidth={2.5}
              fillOpacity={1} 
              fill="url(#colorValue)" 
              animationBegin={0}
              animationDuration={1200}
              animationEasing="ease-out"
              activeDot={{ 
                r: 6, 
                strokeWidth: 2, 
                stroke: isPositive ? "#16C784" : "#EA3943",
                fill: '#1a1f2e'
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Time Range Selector */}
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-text-secondary" />
        <div className="flex gap-1">
          {timeRanges.map((range, index) => (
            <motion.button
              key={range.id}
              onClick={() => setSelectedRange(range.id)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                selectedRange === range.id
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50 scale-105'
                  : 'bg-slate-800/50 text-gray-400 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              {range.label}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioPerformanceChart;
