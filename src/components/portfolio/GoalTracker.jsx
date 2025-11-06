import React from 'react';
import { Target, TrendingUp, Calendar, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const GoalTracker = ({ goals }) => {
  const defaultGoals = goals || [
    {
      id: 1,
      title: 'Retirement Fund',
      target: 150000,
      current: 127358,
      deadline: '2024-12-31',
      color: 'blue'
    },
    {
      id: 2,
      title: 'Emergency Fund',
      target: 50000,
      current: 48500,
      deadline: '2024-06-30',
      color: 'green'
    }
  ];

  const calculateProgress = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  const calculateDaysLeft = (deadline) => {
    const days = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="p-6 bg-card-bg rounded-xl border border-border-color space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-accent/10 rounded-lg">
            <Target className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-text-primary">Investment Goals</h3>
            <p className="text-sm text-text-secondary">Track your progress</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg text-sm font-medium transition-all">
          + New Goal
        </button>
      </div>

      {/* Goals List */}
      <div className="space-y-4">
        {defaultGoals.map((goal, index) => {
          const progress = calculateProgress(goal.current, goal.target);
          const daysLeft = calculateDaysLeft(goal.deadline);
          const remaining = goal.target - goal.current;

          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-primary-bg border border-border-color rounded-lg hover:border-accent/50 transition-all"
            >
              {/* Goal Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-text-primary">{goal.title}</h4>
                  <div className="flex items-center gap-4 mt-1 text-xs text-text-secondary">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {daysLeft} days left
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {formatCurrency(remaining)} to go
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-text-primary">
                    {progress.toFixed(0)}%
                  </p>
                  <p className="text-xs text-text-secondary">Complete</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative h-3 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${
                    goal.color === 'blue'
                      ? 'from-blue-600 to-blue-400'
                      : goal.color === 'green'
                      ? 'from-green-600 to-green-400'
                      : 'from-purple-600 to-purple-400'
                  } rounded-full relative`}
                >
                  {progress > 10 && (
                    <div className="absolute right-2 top-1/2 -translate-y-1/2">
                      {progress >= 100 && (
                        <Award className="w-4 h-4 text-white animate-bounce" />
                      )}
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Amount Info */}
              <div className="flex items-center justify-between mt-2 text-sm">
                <span className="text-text-secondary">
                  {formatCurrency(goal.current)}
                </span>
                <span className="font-medium text-text-primary">
                  {formatCurrency(goal.target)}
                </span>
              </div>

              {/* Achievement Badge */}
              {progress >= 100 && (
                <div className="mt-3 px-3 py-2 bg-green-500/10 border border-green-500/30 rounded-lg flex items-center gap-2">
                  <Award className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-bold text-green-400">
                    Goal Achieved! 🎉
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="pt-4 border-t border-border-color">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-text-primary">
              {defaultGoals.length}
            </p>
            <p className="text-xs text-text-secondary">Active Goals</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-500">
              {defaultGoals.filter(g => calculateProgress(g.current, g.target) >= 100).length}
            </p>
            <p className="text-xs text-text-secondary">Completed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-500">
              {formatCurrency(
                defaultGoals.reduce((sum, g) => sum + (g.target - g.current), 0)
              )}
            </p>
            <p className="text-xs text-text-secondary">Total Remaining</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalTracker;

