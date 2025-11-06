import React, { useState } from 'react';
import { X, Target, Calendar, DollarSign, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const SetGoalsModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    target: '',
    deadline: '',
    category: 'general'
  });

  const goalTemplates = [
    { title: 'Retirement Fund', target: 500000, months: 120, category: 'retirement' },
    { title: 'Emergency Fund', target: 50000, months: 12, category: 'emergency' },
    { title: 'House Down Payment', target: 100000, months: 36, category: 'savings' },
    { title: 'Vacation Fund', target: 10000, months: 6, category: 'lifestyle' }
  ];

  const applyTemplate = (template) => {
    const deadline = new Date();
    deadline.setMonth(deadline.getMonth() + template.months);
    
    setFormData({
      title: template.title,
      target: template.target,
      deadline: deadline.toISOString().split('T')[0],
      category: template.category
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.target || !formData.deadline) {
      toast.error('Bütün məcburi sahələri doldurun!');
      return;
    }

    const newGoal = {
      id: Date.now(),
      ...formData,
      target: parseFloat(formData.target),
      current: 0,
      createdAt: new Date().toISOString()
    };

    onSave?.(newGoal);
    toast.success(`🎯 Goal "${formData.title}" yaradıldı!`);
    onClose();

    setFormData({
      title: '',
      target: '',
      deadline: '',
      category: 'general'
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl bg-[#0a0a0a] border border-slate-800/30 rounded-2xl shadow-2xl overflow-hidden my-8"
              style={{ maxHeight: 'calc(100vh - 4rem)' }}
            >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border-color">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <Target className="w-5 h-5 text-blue-400" />
                </div>
                <h2 className="text-xl font-bold text-text-primary">Set Investment Goal</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <X className="w-5 h-5 text-text-secondary" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              {/* Templates */}
              <div>
                <label className="text-sm font-medium text-text-secondary mb-3 block">
                  Quick Templates
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {goalTemplates.map(template => (
                    <motion.button
                      key={template.title}
                      type="button"
                      onClick={() => applyTemplate(template)}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="p-4 bg-slate-700/30 hover:bg-slate-700/50 border border-slate-600/50 hover:border-blue-500/50 rounded-lg text-left transition-all"
                    >
                      <p className="font-bold text-white text-sm">{template.title}</p>
                      <p className="text-xs text-gray-300 mt-1">
                        ${template.target.toLocaleString()} in {template.months} months
                      </p>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Goal Title */}
              <div>
                <label className="text-sm font-medium text-text-secondary mb-2 block">
                  Goal Name *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g., Retirement Fund, Dream Car"
                  className="w-full px-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                />
              </div>

              {/* Target & Deadline */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-text-secondary mb-2 block">
                    Target Amount * ($)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <input
                      type="number"
                      step="1000"
                      value={formData.target}
                      onChange={(e) => setFormData({...formData, target: e.target.value})}
                      placeholder="50000"
                      className="w-full pl-10 pr-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-text-secondary mb-2 block">
                    Target Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    <input
                      type="date"
                      value={formData.deadline}
                      onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="text-sm font-medium text-text-secondary mb-2 block">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-3 bg-primary-bg border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="general">General</option>
                  <option value="retirement">Retirement</option>
                  <option value="emergency">Emergency Fund</option>
                  <option value="savings">Savings</option>
                  <option value="lifestyle">Lifestyle</option>
                </select>
              </div>

              {/* Preview */}
              {formData.target && formData.deadline && (
                <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                  <p className="text-sm text-blue-400 mb-2">
                    <strong>Goal Preview:</strong>
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-text-secondary">Monthly Required:</p>
                      <p className="font-bold text-text-primary">
                        ${(parseFloat(formData.target) / ((new Date(formData.deadline) - new Date()) / (1000 * 60 * 60 * 24 * 30))).toFixed(0)}
                      </p>
                    </div>
                    <div>
                      <p className="text-text-secondary">Days Remaining:</p>
                      <p className="font-bold text-text-primary">
                        {Math.ceil((new Date(formData.deadline) - new Date()) / (1000 * 60 * 60 * 24))} days
                      </p>
                    </div>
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
                <Target className="w-4 h-4" />
                Create Goal
              </button>
            </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SetGoalsModal;

