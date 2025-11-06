import React from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, Shield, XCircle, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const QuickActions = ({ onNewMiniChart }) => {
  const navigate = useNavigate();

  const handleNewTrade = () => {
    navigate('/portfolio');
    toast.success('Opening Add Position...', { icon: '💼' });
  };

  const handleRiskCheck = () => {
    navigate('/portfolio-analysis');
    toast.success('Opening Risk Analysis...', { icon: '🛡️' });
  };

  const handleAISignals = () => {
    navigate('/ai-copilot');
    toast.success('Opening AI Signals...', { icon: '⚡' });
  };

  const handleCloseAll = () => {
    const confirmed = window.confirm('⚠️ Bütün mövqeləri bağlamaq istədiyinizdən əminsiniz?');
    if (confirmed) {
      toast.success('All positions closing...', { icon: '🔴' });
      // TODO: Implement close all logic
    }
  };

  const actions = [
    { label: 'New Trade', icon: PlusCircle, color: 'accent', onClick: handleNewTrade },
    { label: 'Risk Check', icon: Shield, color: 'secondary', onClick: handleRiskCheck },
    { label: 'AI Signals', icon: Zap, color: 'secondary', onClick: handleAISignals },
    { label: 'Emergency Close All', icon: XCircle, color: 'negative', onClick: handleCloseAll },
  ];
  const getButtonClass = (color) => {
    switch (color) {
      case 'accent':
        return 'bg-accent/20 text-accent hover:bg-accent/30';
      case 'negative':
        return 'bg-negative/20 text-negative hover:bg-negative/30';
      default:
        return 'bg-primary-bg hover:bg-border-color text-text-primary';
    }
  }

  return (
    <motion.div 
        className="bg-card-bg rounded-xl card-padding card-elevation border border-border-color"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
    >
        <h2 className="text-2xl font-bold text-text-primary mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {actions.map(action => (
                <motion.button
                    key={action.label}
                    onClick={action.onClick}
                    className={`flex items-center justify-center gap-2 border border-border-color rounded-lg font-bold transition-colors duration-200 text-sm py-3 px-4 ${getButtonClass(action.color)}`}
                    style={{ minHeight: '50px' }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <action.icon size={16} />
                    <span>{action.label}</span>
                </motion.button>
            ))}
            <motion.button
                onClick={onNewMiniChart}
                className={`flex items-center justify-center gap-2 border border-border-color rounded-lg font-bold transition-colors duration-200 text-sm py-3 px-4 bg-primary-bg hover:bg-border-color text-text-primary`}
                style={{ minHeight: '50px' }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
            >
                <PlusCircle size={16} />
                <span>Mini-Chart</span>
            </motion.button>
        </div>
    </motion.div>
  );
};

export default QuickActions;