import React, { useState } from 'react';
import { TrendingUp, TrendingDown, GitCompare, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const PortfolioComparison = () => {
  const [compareWith, setCompareWith] = useState('sp500');

  const comparisons = {
    sp500: {
      name: 'S&P 500',
      yourReturn: 12.5,
      benchmarkReturn: 8.3,
      yourVolatility: 18.2,
      benchmarkVolatility: 15.4,
      correlation: 0.76
    },
    btc: {
      name: 'Bitcoin',
      yourReturn: 12.5,
      benchmarkReturn: 45.2,
      yourVolatility: 18.2,
      benchmarkVolatility: 65.8,
      correlation: 0.42
    },
    goal: {
      name: 'Your Goal (10% Annual)',
      yourReturn: 12.5,
      targetReturn: 10.0,
      yourVolatility: 18.2,
      targetVolatility: 12.0,
      onTrack: true
    }
  };

  const current = comparisons[compareWith];
  const outperforming = compareWith === 'goal' 
    ? current.yourReturn >= current.targetReturn
    : current.yourReturn > current.benchmarkReturn;

  return (
    <div className="p-6 bg-card-bg rounded-xl border border-border-color space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-purple-500/10 rounded-lg">
            <GitCompare className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-text-primary">Portfolio Comparison</h3>
            <p className="text-sm text-text-secondary">Benchmark your performance</p>
          </div>
        </div>

        {/* Comparison Selector */}
        <select
          value={compareWith}
          onChange={(e) => setCompareWith(e.target.value)}
          className="px-4 py-2 bg-primary-bg border border-border-color rounded-lg text-sm font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
        >
          <option value="sp500">Compare with S&P 500</option>
          <option value="btc">Compare with Bitcoin</option>
          <option value="goal">Compare with My Goal</option>
        </select>
      </div>

      {/* Performance Badge */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`p-4 rounded-xl border-2 ${
          outperforming
            ? 'bg-green-500/10 border-green-500/30'
            : 'bg-orange-500/10 border-orange-500/30'
        }`}
      >
        <div className="flex items-center gap-3">
          {outperforming ? (
            <TrendingUp className="w-6 h-6 text-green-400" />
          ) : (
            <TrendingDown className="w-6 h-6 text-orange-400" />
          )}
          <div>
            <p className={`text-lg font-bold ${outperforming ? 'text-green-400' : 'text-orange-400'}`}>
              {outperforming ? '🎉 Outperforming!' : '📊 Underperforming'}
            </p>
            <p className="text-sm text-text-secondary">
              {outperforming
                ? `You're beating ${current.name} by ${(current.yourReturn - (current.benchmarkReturn || current.targetReturn)).toFixed(1)}%`
                : `${current.name} is ahead by ${((current.benchmarkReturn || current.targetReturn) - current.yourReturn).toFixed(1)}%`
              }
            </p>
          </div>
        </div>
      </motion.div>

      {/* Comparison Bars */}
      <div className="space-y-6">
        {/* Returns */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-secondary">Annual Return</span>
            <div className="flex items-center gap-1">
              <Info className="w-3 h-3 text-text-secondary" />
            </div>
          </div>
          
          {/* Your Return */}
          <div className="mb-2">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-text-primary font-medium">Your Portfolio</span>
              <span className="font-bold text-green-400">+{current.yourReturn}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(current.yourReturn / 50) * 100}%` }}
                className="h-full bg-gradient-to-r from-green-600 to-green-400"
              />
            </div>
          </div>

          {/* Benchmark Return */}
          <div>
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-text-secondary">{current.name}</span>
              <span className="font-bold text-blue-400">
                +{current.benchmarkReturn || current.targetReturn}%
              </span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((current.benchmarkReturn || current.targetReturn) / 50) * 100}%` }}
                className="h-full bg-gradient-to-r from-blue-600 to-blue-400"
              />
            </div>
          </div>
        </div>

        {/* Volatility */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-secondary">Volatility (Risk)</span>
          </div>
          
          {/* Your Volatility */}
          <div className="mb-2">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-text-primary font-medium">Your Portfolio</span>
              <span className="font-bold text-orange-400">{current.yourVolatility}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(current.yourVolatility / 80) * 100}%` }}
                className="h-full bg-gradient-to-r from-orange-600 to-orange-400"
              />
            </div>
          </div>

          {/* Benchmark Volatility */}
          <div>
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-text-secondary">{current.name}</span>
              <span className="font-bold text-purple-400">
                {current.benchmarkVolatility || current.targetVolatility}%
              </span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((current.benchmarkVolatility || current.targetVolatility) / 80) * 100}%` }}
                className="h-full bg-gradient-to-r from-purple-600 to-purple-400"
              />
            </div>
          </div>
        </div>

        {/* Correlation (if applicable) */}
        {current.correlation && (
          <div className="p-4 bg-primary-bg rounded-lg border border-border-color">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Correlation</p>
                <p className="text-xs text-text-secondary mt-1">
                  How closely you track {current.name}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-text-primary">
                  {current.correlation.toFixed(2)}
                </p>
                <p className="text-xs text-text-secondary">
                  {current.correlation > 0.7 ? 'High' : current.correlation > 0.4 ? 'Medium' : 'Low'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Insights */}
      <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
        <p className="text-sm text-blue-400">
          <strong>💡 Insight:</strong> {outperforming
            ? `Great job! Your risk-adjusted returns are strong. Consider maintaining this strategy.`
            : `Consider adjusting your allocation to reduce volatility while improving returns.`
          }
        </p>
      </div>
    </div>
  );
};

export default PortfolioComparison;

