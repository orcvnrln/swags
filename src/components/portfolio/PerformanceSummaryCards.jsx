import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Target, Activity, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ label, value, change, changePercent, icon: Icon, trend, badge }) => {
  const isPositive = trend === 'up' || (change && change > 0);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="relative p-6 bg-slate-800/40 backdrop-blur-sm border border-slate-800/30 rounded-2xl hover:shadow-2xl hover:shadow-blue-500/10 transition-all group overflow-hidden"
    >
      {/* Background gradient effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${isPositive ? 'from-green-500/5 to-emerald-500/5' : 'from-red-500/5 to-orange-500/5'} opacity-0 group-hover:opacity-100 transition-opacity`} />
      
      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className={`p-2.5 rounded-lg ${isPositive ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
            <Icon className={`w-5 h-5 ${isPositive ? 'text-green-500' : 'text-red-500'}`} />
          </div>
          
          {badge && (
            <span className={`px-2 py-1 text-xs font-bold rounded-full ${
              badge === 'Excellent' ? 'bg-green-500/20 text-green-400' :
              badge === 'Good' ? 'bg-blue-500/20 text-blue-400' :
              'bg-orange-500/20 text-orange-400'
            }`}>
              {badge}
            </span>
          )}
        </div>

        {/* Value */}
        <div className="space-y-1">
          <p className="text-2xl font-bold text-text-primary">{value}</p>
          <p className="text-xs text-text-secondary font-medium">{label}</p>
        </div>

        {/* Change */}
        {(change !== undefined || changePercent) && (
          <div className={`flex items-center gap-1 mt-3 text-sm font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{changePercent || `${change > 0 ? '+' : ''}${change}`}</span>
            <span className="text-xs text-text-secondary ml-1">today</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const PerformanceSummaryCards = ({ data }) => {
  const stats = [
    {
      label: 'Total Portfolio Value',
      value: data?.totalValue || '$127,358.75',
      change: data?.totalChange || 2.31,
      changePercent: '+2.31%',
      icon: DollarSign,
      trend: 'up'
    },
    {
      label: "Today's P&L",
      value: data?.todayPnL || '+$1,250.56',
      change: data?.todayChange || 0.98,
      changePercent: '+0.98%',
      icon: TrendingUp,
      trend: 'up'
    },
    {
      label: 'Win Rate',
      value: data?.winRate || '73.2%',
      icon: Target,
      badge: 'Good',
      trend: 'up'
    },
    {
      label: 'Sharpe Ratio',
      value: data?.sharpeRatio || '1.84',
      icon: Activity,
      badge: 'Excellent',
      trend: 'up'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default PerformanceSummaryCards;

