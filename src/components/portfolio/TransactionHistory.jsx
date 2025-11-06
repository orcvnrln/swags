import React, { useState } from 'react';
import { Clock, TrendingUp, TrendingDown, Download, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const TransactionHistory = () => {
  const [filter, setFilter] = useState('all');

  const transactions = [
    {
      id: 1,
      type: 'buy',
      symbol: 'BTC/USD',
      amount: 0.5,
      price: 42000,
      total: 21000,
      fee: 21,
      date: '2024-01-15 14:30',
      status: 'completed'
    },
    {
      id: 2,
      type: 'sell',
      symbol: 'ETH/USD',
      amount: 2.0,
      price: 2250,
      total: 4500,
      fee: 4.5,
      pnl: -350,
      date: '2024-01-14 10:15',
      status: 'completed'
    },
    {
      id: 3,
      type: 'buy',
      symbol: 'AAPL',
      amount: 10,
      price: 175.50,
      total: 1755,
      fee: 1.76,
      date: '2024-01-13 09:00',
      status: 'completed'
    },
    {
      id: 4,
      type: 'dividend',
      symbol: 'AAPL',
      amount: 10,
      total: 24.50,
      date: '2024-01-10 00:00',
      status: 'completed'
    }
  ];

  const filteredTransactions = filter === 'all' 
    ? transactions 
    : transactions.filter(t => t.type === filter);

  const totalFees = transactions.reduce((sum, t) => sum + (t.fee || 0), 0);
  const totalVolume = transactions
    .filter(t => t.type === 'buy' || t.type === 'sell')
    .reduce((sum, t) => sum + t.total, 0);

  return (
    <div className="p-6 bg-slate-800/40 backdrop-blur-sm border border-slate-800/30 rounded-2xl shadow-xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 rounded-lg">
            <Clock className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-text-primary">Transaction History</h3>
            <p className="text-sm text-text-secondary">Last 30 days</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 bg-primary-bg border border-border-color rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="all">All Types</option>
            <option value="buy">Buy Only</option>
            <option value="sell">Sell Only</option>
            <option value="dividend">Dividends</option>
          </select>

          {/* Export */}
          <button className="px-3 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-all">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 p-4 bg-primary-bg rounded-lg border border-border-color">
        <div>
          <p className="text-xs text-text-secondary mb-1">Total Volume</p>
          <p className="text-xl font-bold text-text-primary">
            ${totalVolume.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-text-secondary mb-1">Transactions</p>
          <p className="text-xl font-bold text-text-primary">
            {filteredTransactions.length}
          </p>
        </div>
        <div>
          <p className="text-xs text-text-secondary mb-1">Total Fees</p>
          <p className="text-xl font-bold text-orange-400">
            ${totalFees.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-1 max-h-96 overflow-y-auto">
        {filteredTransactions.map((tx, index) => (
          <motion.div
            key={tx.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`p-4 rounded-lg transition-colors border-l-4 ${
              tx.type === 'buy' 
                ? 'border-l-green-500 bg-slate-800/30 hover:bg-slate-700/50' 
                : tx.type === 'sell'
                ? 'border-l-red-500 bg-slate-800/50 hover:bg-slate-700/50'
                : 'border-l-blue-500 bg-slate-800/30 hover:bg-slate-700/50'
            } ${index % 2 === 0 ? 'bg-slate-800/30' : 'bg-slate-800/50'}`}
          >
            <div className="flex items-center justify-between">
              {/* Left: Type & Symbol */}
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  tx.type === 'buy' ? 'bg-green-500/10' :
                  tx.type === 'sell' ? 'bg-red-500/10' :
                  'bg-blue-500/10'
                }`}>
                  {tx.type === 'buy' ? (
                    <span className="text-green-400 text-lg font-bold">↗</span>
                  ) : tx.type === 'sell' ? (
                    <span className="text-red-400 text-lg font-bold">↘</span>
                  ) : (
                    <Download className="w-4 h-4 text-blue-400" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                      tx.type === 'buy' ? 'bg-green-500/20 text-green-400' :
                      tx.type === 'sell' ? 'bg-red-500/20 text-red-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {tx.type}
                    </span>
                    <span className="font-bold text-white">{tx.symbol}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {tx.date}
                  </p>
                </div>
              </div>

              {/* Middle: Details */}
              <div className="text-right">
                <p className="text-sm font-medium text-gray-300">
                  {tx.type === 'dividend' ? '' : `${tx.amount} @ $${tx.price?.toLocaleString()}`}
                </p>
                {tx.fee && (
                  <p className="text-xs text-gray-400">
                    Fee: ${tx.fee.toFixed(2)}
                  </p>
                )}
              </div>

              {/* Right: Total & P&L */}
              <div className="text-right min-w-[100px]">
                <p className="text-lg font-bold text-white">
                  ${tx.total.toLocaleString()}
                </p>
                {tx.pnl !== undefined && (
                  <p className={`text-sm font-medium ${tx.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.pnl >= 0 ? '+' : ''}{tx.pnl} P&L
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      <button className="w-full py-2 text-sm font-medium text-accent hover:underline">
        Load More Transactions
      </button>
    </div>
  );
};

export default TransactionHistory;

