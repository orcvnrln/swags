import React, { useState } from 'react';
import { X, Zap, AlertTriangle, TrendingUp, ArrowRight, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const RebalanceModal = ({ isOpen, onClose, onRebalance }) => {
  const [selectedSuggestions, setSelectedSuggestions] = useState([]);

  const rebalanceSuggestions = [
    {
      id: 1,
      action: 'Reduce Crypto Exposure',
      from: '29.9%',
      to: '20%',
      symbol: 'BTC/USD',
      amount: 'Sell 0.15 BTC',
      impact: {
        risk: '-12%',
        sharpe: '+0.08',
        diversification: '+5%'
      },
      priority: 'high',
      reason: 'Crypto allocation above target threshold'
    },
    {
      id: 2,
      action: 'Reduce TSLA Concentration',
      from: '12%',
      to: '8%',
      symbol: 'TSLA',
      amount: 'Sell 3 shares',
      impact: {
        risk: '-8%',
        concentration: '-40%',
        diversification: '+3%'
      },
      priority: 'medium',
      reason: 'Single stock concentration risk'
    },
    {
      id: 3,
      action: 'Add Bond Allocation',
      from: '6%',
      to: '15%',
      symbol: 'TLT (iShares Bonds)',
      amount: 'Buy $11,462 worth',
      impact: {
        risk: '-15%',
        volatility: '-4.2%',
        stability: '+22%'
      },
      priority: 'low',
      reason: 'Improve risk-adjusted returns'
    }
  ];

  const toggleSuggestion = (id) => {
    setSelectedSuggestions(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleExecute = () => {
    if (selectedSuggestions.length === 0) {
      toast.error('Ən azı 1 təklif seçin!');
      return;
    }

    const selected = rebalanceSuggestions.filter(s => selectedSuggestions.includes(s.id));
    onRebalance?.(selected);
    toast.success(`✅ ${selectedSuggestions.length} rebalance əməliyyatı icra edildi!`);
    onClose();
    setSelectedSuggestions([]);
  };

  const totalImpact = rebalanceSuggestions
    .filter(s => selectedSuggestions.includes(s.id))
    .reduce((acc, s) => ({
      risk: acc.risk + parseFloat(s.impact.risk),
      sharpe: acc.sharpe + parseFloat(s.impact.sharpe || 0)
    }), { risk: 0, sharpe: 0 });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl bg-card-bg border border-border-color rounded-2xl shadow-2xl z-50 max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border-color bg-gradient-to-r from-purple-500/10 to-blue-500/10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Zap className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-text-primary">Auto-Rebalance Suggestions</h2>
                  <p className="text-sm text-text-secondary">AI-powered portfolio optimization</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>

            {/* Suggestions */}
            <div className="p-6 space-y-4 overflow-y-auto max-h-[calc(90vh-260px)]">
              {rebalanceSuggestions.map((suggestion, index) => (
                <motion.div
                  key={suggestion.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-5 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedSuggestions.includes(suggestion.id)
                      ? 'border-accent bg-accent/5'
                      : 'border-border-color hover:border-accent/50'
                  }`}
                  onClick={() => toggleSuggestion(suggestion.id)}
                >
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <div className={`w-5 h-5 mt-1 rounded border-2 flex items-center justify-center transition-all ${
                      selectedSuggestions.includes(suggestion.id)
                        ? 'bg-accent border-accent'
                        : 'border-border-color'
                    }`}>
                      {selectedSuggestions.includes(suggestion.id) && (
                        <CheckCircle className="w-4 h-4 text-white" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-text-primary">{suggestion.action}</h4>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                            suggestion.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                            suggestion.priority === 'medium' ? 'bg-orange-500/20 text-orange-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}>
                            {suggestion.priority.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      {/* Allocation Change */}
                      <div className="flex items-center gap-2 mb-3 text-sm">
                        <span className="px-2 py-1 bg-red-500/10 text-red-400 rounded font-mono">
                          {suggestion.from}
                        </span>
                        <ArrowRight className="w-4 h-4 text-text-secondary" />
                        <span className="px-2 py-1 bg-green-500/10 text-green-400 rounded font-mono">
                          {suggestion.to}
                        </span>
                      </div>

                      {/* Action */}
                      <p className="text-sm font-medium text-text-primary mb-2">
                        {suggestion.amount}
                      </p>

                      {/* Reason */}
                      <p className="text-xs text-text-secondary mb-3">
                        {suggestion.reason}
                      </p>

                      {/* Impact Metrics */}
                      <div className="flex gap-3 flex-wrap">
                        {Object.entries(suggestion.impact).map(([key, value]) => (
                          <div key={key} className="px-3 py-1.5 bg-primary-bg rounded-lg">
                            <p className="text-xs text-text-secondary capitalize">{key}</p>
                            <p className={`text-sm font-bold ${
                              value.startsWith('+') ? 'text-green-400' : 'text-blue-400'
                            }`}>
                              {value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border-color bg-primary-bg/50">
              {/* Impact Summary */}
              {selectedSuggestions.length > 0 && (
                <div className="mb-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <p className="text-sm font-medium text-green-400 mb-2">
                    Total Expected Impact:
                  </p>
                  <div className="flex gap-4 text-sm">
                    <span className="text-text-primary">
                      Risk: <strong className="text-green-400">{totalImpact.risk.toFixed(1)}%</strong>
                    </span>
                    <span className="text-text-primary">
                      Sharpe: <strong className="text-green-400">+{totalImpact.sharpe.toFixed(2)}</strong>
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <p className="text-sm text-text-secondary">
                  {selectedSuggestions.length} of {rebalanceSuggestions.length} selected
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 border border-border-color rounded-lg text-text-primary hover:bg-white/5 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleExecute}
                    disabled={selectedSuggestions.length === 0}
                    className="px-6 py-2.5 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
                  >
                    <Zap className="w-4 h-4" />
                    Execute Rebalance
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default RebalanceModal;

