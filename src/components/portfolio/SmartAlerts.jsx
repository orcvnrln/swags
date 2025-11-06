import React from 'react';
import { Brain, AlertTriangle, TrendingUp, Shield, X, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SmartAlerts = ({ alerts, onDismiss }) => {
  const defaultAlerts = alerts || [
    {
      id: 1,
      type: 'warning',
      title: 'High Correlation Risk',
      message: 'BTC correlation with tech stocks increased to 0.89. Consider reducing exposure.',
      action: 'View Analysis',
      priority: 'high'
    },
    {
      id: 2,
      type: 'opportunity',
      title: 'Rebalance Suggested',
      message: 'Your portfolio drift is 8.2%. Auto-rebalance can improve Sharpe ratio by 0.15.',
      action: 'Auto-Rebalance',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'info',
      title: 'Goal Achievement',
      message: 'Emergency Fund goal is 97% complete. Only $1,500 to go!',
      action: 'Add Funds',
      priority: 'low'
    }
  ];

  const getAlertStyle = (type) => {
    switch (type) {
      case 'warning':
        return {
          bg: 'bg-orange-500/10',
          border: 'border-orange-500/30',
          text: 'text-orange-400',
          icon: AlertTriangle
        };
      case 'opportunity':
        return {
          bg: 'bg-green-500/10',
          border: 'border-green-500/30',
          text: 'text-green-400',
          icon: TrendingUp
        };
      default:
        return {
          bg: 'bg-blue-500/10',
          border: 'border-blue-500/30',
          text: 'text-blue-400',
          icon: Shield
        };
    }
  };

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {defaultAlerts.map((alert, index) => {
          const style = getAlertStyle(alert.type);
          const Icon = style.icon;

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 ${style.bg} border ${style.border} rounded-xl`}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={`p-2 bg-card-bg rounded-lg ${style.text}`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span className={`font-bold ${style.text}`}>{alert.title}</span>
                      {alert.priority === 'high' && (
                        <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs font-bold rounded-full">
                          HIGH
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => onDismiss?.(alert.id)}
                      className="text-text-secondary hover:text-text-primary transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-text-secondary mt-1">
                    {alert.message}
                  </p>

                  <button className={`inline-flex items-center gap-1 mt-3 text-sm font-medium ${style.text} hover:underline`}>
                    {alert.action}
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default SmartAlerts;

