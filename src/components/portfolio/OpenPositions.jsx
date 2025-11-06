import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, X, MoreVertical } from 'lucide-react';

const OpenPositions = ({ data }) => {
  // Generate gradient color for each asset based on symbol
  const getAssetGradient = (symbol) => {
    const colors = [
      'from-blue-500 to-cyan-500',
      'from-purple-500 to-pink-500',
      'from-green-500 to-emerald-500',
      'from-orange-500 to-red-500',
      'from-indigo-500 to-purple-500',
      'from-yellow-500 to-orange-500',
    ];
    const index = symbol.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-800/30 rounded-2xl p-6 shadow-xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="w-1 h-8 bg-blue-500 rounded-full"></span>
        <h3 className="text-2xl font-bold text-white">Open Positions</h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700/50">
              <th className="text-xs tracking-wider text-gray-400 uppercase py-4 px-4 text-left font-semibold">Symbol</th>
              <th className="text-xs tracking-wider text-gray-400 uppercase py-4 px-4 text-right font-semibold">Quantity</th>
              <th className="text-xs tracking-wider text-gray-400 uppercase py-4 px-4 text-right font-semibold">Avg. Price</th>
              <th className="text-xs tracking-wider text-gray-400 uppercase py-4 px-4 text-right font-semibold">Current</th>
              <th className="text-xs tracking-wider text-gray-400 uppercase py-4 px-4 text-right font-semibold">P&L</th>
              <th className="text-xs tracking-wider text-gray-400 uppercase py-4 px-4 text-right font-semibold">% P&L</th>
              <th className="text-xs tracking-wider text-gray-400 uppercase py-4 px-4 text-center font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data && data.map((pos, index) => (
              <motion.tr 
                key={pos.symbol}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors"
              >
                {/* Symbol with Logo */}
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAssetGradient(pos.symbol)} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                      {pos.symbol.substring(0, 2)}
                    </div>
                    <span className="font-bold text-base text-white">{pos.symbol}</span>
                  </div>
                </td>

                {/* Quantity */}
                <td className="py-4 px-4 text-right">
                  <span className="text-base text-gray-300 font-mono">{pos.quantity.toLocaleString()}</span>
                </td>

                {/* Avg Price */}
                <td className="py-4 px-4 text-right">
                  <span className="text-base text-gray-300 font-mono">${pos.avgPrice.toFixed(2)}</span>
                </td>

                {/* Current Price */}
                <td className="py-4 px-4 text-right">
                  <span className="text-base text-white font-mono font-semibold">${pos.currentPrice.toFixed(2)}</span>
                </td>

                {/* P&L */}
                <td className="py-4 px-4 text-right">
                  <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-base font-semibold font-mono ${
                    pos.pnl >= 0 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {pos.pnl >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    ${Math.abs(pos.pnl).toFixed(2)}
                  </span>
                </td>

                {/* % P&L */}
                <td className="py-4 px-4 text-right">
                  <span className={`text-base font-bold ${
                    pos.pnlPercent >= 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {pos.pnlPercent >= 0 ? '+' : ''}{pos.pnlPercent.toFixed(2)}%
                  </span>
                </td>

                {/* Actions */}
                <td className="py-4 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-all"
                      title="Close Position"
                    >
                      <X className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 bg-slate-700/50 hover:bg-slate-700 text-gray-400 rounded-lg transition-all"
                      title="More Actions"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      {data && data.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No open positions</p>
        </div>
      )}
    </div>
  );
};

export default OpenPositions;
