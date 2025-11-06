import React, { useState } from 'react';
import { X, Plus, Search, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const AddPositionModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    symbol: '',
    type: 'stock',
    amount: '',
    entryPrice: '',
    stopLoss: '',
    takeProfit: '',
    notes: ''
  });

  const popularAssets = [
    { symbol: 'BTC/USD', name: 'Bitcoin', type: 'crypto' },
    { symbol: 'ETH/USD', name: 'Ethereum', type: 'crypto' },
    { symbol: 'AAPL', name: 'Apple Inc', type: 'stock' },
    { symbol: 'TSLA', name: 'Tesla Inc', type: 'stock' },
    { symbol: 'EUR/USD', name: 'Euro', type: 'forex' },
    { symbol: 'GC', name: 'Gold', type: 'commodity' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.symbol || !formData.amount || !formData.entryPrice) {
      toast.error('Symbol, Amount və Entry Price məcburidir!');
      return;
    }

    const newPosition = {
      id: Date.now(),
      ...formData,
      amount: parseFloat(formData.amount),
      entryPrice: parseFloat(formData.entryPrice),
      stopLoss: formData.stopLoss ? parseFloat(formData.stopLoss) : null,
      takeProfit: formData.takeProfit ? parseFloat(formData.takeProfit) : null,
      date: new Date().toISOString()
    };

    onAdd?.(newPosition);
    toast.success(`✅ ${formData.symbol} position əlavə edildi!`);
    onClose();
    
    // Reset form
    setFormData({
      symbol: '',
      type: 'stock',
      amount: '',
      entryPrice: '',
      stopLoss: '',
      takeProfit: '',
      notes: ''
    });
  };

  const selectAsset = (asset) => {
    setFormData(prev => ({
      ...prev,
      symbol: asset.symbol,
      type: asset.type
    }));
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
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-card-bg border border-border-color rounded-2xl shadow-2xl z-50 max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border-color">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Plus className="w-5 h-5 text-accent" />
                </div>
                <h2 className="text-xl font-bold text-text-primary">Add New Position</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              {/* Quick Select */}
              <div>
                <label className="text-sm font-medium text-text-secondary mb-2 block">
                  Popular Assets
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {popularAssets.map(asset => (
                    <button
                      key={asset.symbol}
                      type="button"
                      onClick={() => selectAsset(asset)}
                      className={`p-3 border rounded-lg text-left transition-all ${
                        formData.symbol === asset.symbol
                          ? 'border-accent bg-accent/10'
                          : 'border-border-color hover:border-accent/50'
                      }`}
                    >
                      <p className="font-bold text-text-primary text-sm">{asset.symbol}</p>
                      <p className="text-xs text-text-secondary">{asset.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Symbol Input */}
              <div>
                <label className="text-sm font-medium text-text-secondary mb-2 block">
                  Symbol *
                </label>
                <input
                  type="text"
                  value={formData.symbol}
                  onChange={(e) => setFormData({...formData, symbol: e.target.value.toUpperCase()})}
                  placeholder="BTC/USD, AAPL, etc."
                  className="w-full px-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>

              {/* Type */}
              <div>
                <label className="text-sm font-medium text-text-secondary mb-2 block">
                  Asset Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full px-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="stock">Stock</option>
                  <option value="crypto">Cryptocurrency</option>
                  <option value="forex">Forex</option>
                  <option value="commodity">Commodity</option>
                  <option value="etf">ETF</option>
                </select>
              </div>

              {/* Amount & Price */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-text-secondary mb-2 block">
                    Amount *
                  </label>
                  <input
                    type="number"
                    step="0.00000001"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    placeholder="0.5"
                    className="w-full px-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-text-secondary mb-2 block">
                    Entry Price *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.entryPrice}
                    onChange={(e) => setFormData({...formData, entryPrice: e.target.value})}
                    placeholder="42000"
                    className="w-full px-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                  />
                </div>
              </div>

              {/* Stop Loss & Take Profit */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-text-secondary mb-2 block">
                    Stop Loss (optional)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.stopLoss}
                    onChange={(e) => setFormData({...formData, stopLoss: e.target.value})}
                    placeholder="40000"
                    className="w-full px-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-text-secondary mb-2 block">
                    Take Profit (optional)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.takeProfit}
                    onChange={(e) => setFormData({...formData, takeProfit: e.target.value})}
                    placeholder="45000"
                    className="w-full px-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="text-sm font-medium text-text-secondary mb-2 block">
                  Notes (optional)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Trading strategy, analysis notes..."
                  rows={3}
                  className="w-full px-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                />
              </div>

              {/* Total Calculation */}
              {formData.amount && formData.entryPrice && (
                <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Total Investment:</span>
                    <span className="text-xl font-bold text-accent">
                      ${(parseFloat(formData.amount) * parseFloat(formData.entryPrice)).toLocaleString(undefined, {maximumFractionDigits: 2})}
                    </span>
                  </div>
                </div>
              )}
            </form>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-border-color bg-primary-bg/50">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 border border-border-color rounded-lg text-text-primary hover:bg-white/5 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-2.5 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-all flex items-center gap-2 hover:shadow-lg"
              >
                <Plus className="w-4 h-4" />
                Add Position
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AddPositionModal;

