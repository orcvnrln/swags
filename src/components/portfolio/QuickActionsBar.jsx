import React from 'react';
import { 
  Plus, 
  Download, 
  Zap, 
  Target, 
  RefreshCw,
  Share2,
  Settings,
  TrendingUp
} from 'lucide-react';

const QuickActionsBar = ({ onAddPosition, onExport, onRebalance, onSetGoals }) => {
  return (
    <div className="flex flex-wrap gap-3 p-4 bg-card-bg rounded-xl border border-border-color">
      {/* Primary Actions */}
      <button
        onClick={onAddPosition}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
      >
        <Plus className="w-4 h-4" />
        <span>Add Position</span>
      </button>

      {/* Secondary Actions */}
      <button
        onClick={onRebalance}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all hover:shadow-lg"
      >
        <Zap className="w-4 h-4" />
        <span>Auto-Rebalance</span>
      </button>

      <button
        onClick={onSetGoals}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-card-bg border border-border-color hover:bg-white/5 text-text-primary rounded-lg font-medium transition-all"
      >
        <Target className="w-4 h-4" />
        <span>Set Goals</span>
      </button>

      {/* Utility Actions */}
      <button
        onClick={onExport}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-card-bg border border-border-color hover:bg-white/5 text-text-primary rounded-lg font-medium transition-all"
      >
        <Download className="w-4 h-4" />
        <span className="hidden sm:inline">Export</span>
      </button>

      <button
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-card-bg border border-border-color hover:bg-white/5 text-text-primary rounded-lg font-medium transition-all"
      >
        <Share2 className="w-4 h-4" />
        <span className="hidden sm:inline">Share</span>
      </button>

      <button
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-card-bg border border-border-color hover:bg-white/5 text-text-primary rounded-lg font-medium transition-all"
      >
        <RefreshCw className="w-4 h-4" />
      </button>

      {/* Right aligned - AI Insights */}
      <div className="ml-auto flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600/10 to-blue-600/10 border border-purple-500/30 rounded-lg">
        <TrendingUp className="w-4 h-4 text-purple-400" />
        <span className="text-sm font-medium text-purple-400">AI Active</span>
        <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
      </div>
    </div>
  );
};

export default QuickActionsBar;

