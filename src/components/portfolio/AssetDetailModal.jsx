import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, TrendingDown, BarChart3, PieChart as PieChartIcon, AlertTriangle, DollarSign } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const AssetDetailModal = ({ isOpen, onClose, assetData }) => {
  if (!assetData) return null;

  // Generate historical performance data for the asset
  const generateHistoricalData = () => {
    const data = [];
    let value = assetData.value * 0.8;
    for (let i = 30; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      value += (Math.random() - 0.4) * (assetData.value * 0.02);
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: Math.round(value),
      });
    }
    return data;
  };

  const historicalData = generateHistoricalData();
  const isPositive = assetData.change >= 0;

  // Sample transactions
  const transactions = [
    { type: 'BUY', date: '2024-10-15', amount: '$5,000', shares: 50 },
    { type: 'BUY', date: '2024-09-22', amount: '$3,500', shares: 35 },
    { type: 'SELL', date: '2024-08-10', amount: '$2,000', shares: 20 },
    { type: 'BUY', date: '2024-07-05', amount: '$4,500', shares: 45 },
  ];

  // Risk metrics
  const riskMetrics = {
    volatility: (Math.random() * 20 + 10).toFixed(1),
    sharpeRatio: (Math.random() * 1.5 + 0.5).toFixed(2),
    beta: (Math.random() * 0.8 + 0.6).toFixed(2),
    maxDrawdown: (Math.random() * 15 + 5).toFixed(1),
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gray-900 p-3 rounded-lg shadow-xl border border-gray-700"
        >
          <p className="text-xs text-gray-400">{payload[0].payload.date}</p>
          <p className="text-sm font-bold text-green-400">
            ${payload[0].value.toLocaleString()}
          </p>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl bg-[#0a0a0a] rounded-2xl border border-slate-800/30 shadow-2xl overflow-hidden flex flex-col my-8"
              style={{ maxHeight: 'calc(100vh - 4rem)' }}
            >
            {/* Header */}
            <div className="p-6 border-b border-slate-800/30 flex items-center justify-between bg-[#0f0f0f]">
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${assetData.color}20`, border: `2px solid ${assetData.color}` }}
                >
                  <PieChartIcon className="w-6 h-6" style={{ color: assetData.color }} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-100">{assetData.name}</h2>
                  <p className="text-sm text-gray-400">Detailed Asset Breakdown</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-400 hover:text-gray-100" />
              </button>
            </div>

            {/* Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-[#0f0f0f] backdrop-blur-sm border border-slate-700/30 rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 text-gray-400 mb-2">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-xs font-semibold">Current Value</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-100">
                    ${assetData.value.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {assetData.percentage}% of portfolio
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="bg-[#0f0f0f] backdrop-blur-sm border border-slate-700/30 rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 text-gray-400 mb-2">
                    {isPositive ? (
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    )}
                    <span className="text-xs font-semibold">Performance</span>
                  </div>
                  <p className={`text-2xl font-bold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? '+' : ''}{assetData.change}%
                  </p>
                  <p className="text-xs text-gray-400 mt-1">30-day change</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-[#0f0f0f] backdrop-blur-sm border border-slate-700/30 rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 text-gray-400 mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-xs font-semibold">Volatility</span>
                  </div>
                  <p className="text-2xl font-bold text-yellow-400">
                    {riskMetrics.volatility}%
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Annualized</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="bg-[#0f0f0f] backdrop-blur-sm border border-slate-700/30 rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 text-gray-400 mb-2">
                    <BarChart3 className="w-4 h-4" />
                    <span className="text-xs font-semibold">Sharpe Ratio</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-400">
                    {riskMetrics.sharpeRatio}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">Risk-adjusted return</p>
                </motion.div>
              </div>

              {/* Performance Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6"
              >
                <h3 className="text-lg font-bold text-gray-100 mb-4">30-Day Performance</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={historicalData}>
                      <defs>
                        <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0.3}/>
                          <stop offset="95%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0}/>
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
                      <Tooltip content={<CustomTooltip />} />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke={isPositive ? "#10b981" : "#ef4444"} 
                        strokeWidth={2.5}
                        fillOpacity={1} 
                        fill="url(#areaGradient)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Risk Metrics & Transactions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Risk Metrics */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                  className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6"
                >
                  <h3 className="text-lg font-bold text-gray-100 mb-4">Risk Metrics</h3>
                  <div className="space-y-4">
                    {Object.entries(riskMetrics).map(([key, value], index) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-sm text-gray-400 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <span className="text-base font-bold text-gray-100">
                          {value}{key === 'beta' ? '' : '%'}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Recent Transactions */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6"
                >
                  <h3 className="text-lg font-bold text-gray-100 mb-4">Recent Transactions</h3>
                  <div className="space-y-3">
                    {transactions.map((tx, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            tx.type === 'BUY' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                          }`}>
                            {tx.type}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-gray-100">{tx.amount}</p>
                            <p className="text-xs text-gray-500">{tx.date}</p>
                          </div>
                        </div>
                        <span className="text-sm text-gray-400">{tx.shares} shares</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-6 border-t border-slate-800/30 bg-[#0f0f0f] flex items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-gray-700/50 hover:bg-gray-700 rounded-lg text-sm font-bold text-gray-100 transition-all"
              >
                Close
              </button>
              <button
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-bold text-white transition-all shadow-lg shadow-blue-500/20"
              >
                Trade {assetData.name}
              </button>
            </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AssetDetailModal;

