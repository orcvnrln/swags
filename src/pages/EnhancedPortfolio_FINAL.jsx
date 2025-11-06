import React, { useState, useEffect, Suspense } from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, ChevronDown, Bell, Loader, RefreshCw, Download, Share2 } from 'lucide-react';
import ErrorBoundary from '@/components/ErrorBoundary';
import PortfolioLoadingSkeleton from '@/components/portfolio/PortfolioLoadingSkeleton';
import PortfolioPerformanceChart from '@/components/portfolio/PortfolioPerformanceChart';
import AssetAllocationPie from '@/components/portfolio/AssetAllocationPie';
import PositionsTable from '@/components/portfolio/PositionsTable';
import RiskAnalysisPanel from '@/components/portfolio/RiskAnalysisPanel';
import RecommendationsPanel from '@/components/portfolio/RecommendationsPanel';
import PortfolioHistory from '@/components/portfolio/PortfolioHistory';
import PortfolioHealthScore from '@/components/portfolio/PortfolioHealthScore';
import PositionCoaching from '@/components/portfolio/PositionCoaching';
import AICopilot from '@/components/portfolio/AICopilot';
import QuickActionsBar from '@/components/portfolio/QuickActionsBar';
import PerformanceSummaryCards from '@/components/portfolio/PerformanceSummaryCards';
import PortfolioFilters from '@/components/portfolio/PortfolioFilters';
import GoalTracker from '@/components/portfolio/GoalTracker';
import SmartAlerts from '@/components/portfolio/SmartAlerts';
import PortfolioComparison from '@/components/portfolio/PortfolioComparison';
import TransactionHistory from '@/components/portfolio/TransactionHistory';
import KeyboardShortcutsHelp from '@/components/portfolio/KeyboardShortcutsHelp';
import AddPositionModal from '@/components/portfolio/AddPositionModal';
import RebalanceModal from '@/components/portfolio/RebalanceModal';
import SetGoalsModal from '@/components/portfolio/SetGoalsModal';
import useKeyboardShortcuts from '@/hooks/useKeyboardShortcuts';
import { exportToCSV, exportToPDF, sharePortfolio, generatePortfolioSnapshot } from '@/utils/portfolioExport';
import toast from 'react-hot-toast';

// Mock positions data for coaching
const mockPositions = [
  { symbol: 'BTC/USD', pnl: 475, pnlPercent: 2.31 },
  { symbol: 'ETH/USD', pnl: -350, pnlPercent: -3.11 },
  { symbol: 'AAPL', pnl: 365, pnlPercent: 3.28 },
  { symbol: 'EUR/USD', pnl: 60, pnlPercent: 0.11 },
  { symbol: 'GOOGL', pnl: 110, pnlPercent: 0.77 },
];

const EnhancedPortfolio = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [portfolioData, setPortfolioData] = useState(null);
  const [showAddPosition, setShowAddPosition] = useState(false);
  const [showRebalance, setShowRebalance] = useState(false);
  const [showGoals, setShowGoals] = useState(false);
  
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'ai-insights', label: 'AI Insights' },
    { id: 'analysis', label: 'Analysis' },
    { id: 'history', label: 'History' },
  ];

  // Simulate data loading
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      setPortfolioData({ loaded: true });
      setIsLoading(false);
    };
    loadData();
  }, []);

  // Handlers
  const handleAddPosition = () => {
    setShowAddPosition(true);
  };

  const handlePositionAdded = (position) => {
    console.log('New position:', position);
    // TODO: Add to state/Redux
  };

  const handleExport = async () => {
    const snapshot = generatePortfolioSnapshot();
    exportToCSV(mockPositions, 'portfolio-positions.csv');
    toast.success('Portfolio exported as CSV!', {
      icon: '📊',
      duration: 3000
    });
  };

  const handleRebalance = () => {
    setShowRebalance(true);
  };

  const handleRebalanceExecute = (suggestions) => {
    console.log('Executing rebalance:', suggestions);
    // TODO: Execute rebalance actions
  };

  const handleSetGoals = () => {
    setShowGoals(true);
  };

  const handleGoalSaved = (goal) => {
    console.log('New goal:', goal);
    // TODO: Save to state/Redux
  };

  const handleRefresh = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsLoading(false);
    toast.success('Portfolio data refreshed! 🔄');
  };

  const handleShare = () => {
    const result = sharePortfolio(generatePortfolioSnapshot());
    if (result === 'copied') {
      toast.success('Portfolio summary copied to clipboard! 📋');
    }
  };

  // Keyboard Shortcuts
  useKeyboardShortcuts({
    'cmd+k': () => document.querySelector('input[placeholder*="Search"]')?.focus(),
    'cmd+n': handleAddPosition,
    'cmd+e': handleExport,
    'cmd+r': () => toast.success('Refreshing...'),
    'cmd+g': handleSetGoals,
    'cmd+b': handleRebalance,
    '1': () => setActiveTab('overview'),
    '2': () => setActiveTab('ai-insights'),
    '3': () => setActiveTab('analysis'),
    '4': () => setActiveTab('history')
  });

  // Show loading state
  if (isLoading) {
    return <PortfolioLoadingSkeleton />;
  }
  
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-black p-6 space-y-8">
      {/* Header with Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-text-primary">Portfolio</h1>
            <button
              onClick={handleRefresh}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="Refresh (⌘R)"
            >
              <RefreshCw className={`w-5 h-5 text-text-secondary hover:text-text-primary ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            AI-powered portfolio management və analiz
          </p>
        </motion.div>
        
        {/* Tabs & Actions */}
        <div className="flex items-center gap-3 flex-wrap">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-accent text-white'
                  : 'bg-white/5 text-text-secondary hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2 ml-3 pl-3 border-l border-border-color">
            <button
              onClick={handleShare}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="Share Portfolio"
            >
              <Share2 className="w-4 h-4 text-text-secondary hover:text-text-primary" />
            </button>
            <button
              onClick={handleExport}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              title="Export (⌘E)"
            >
              <Download className="w-4 h-4 text-text-secondary hover:text-text-primary" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Overview Tab Content */}
      {activeTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Quick Actions Bar */}
          <QuickActionsBar
            onAddPosition={handleAddPosition}
            onExport={handleExport}
            onRebalance={handleRebalance}
            onSetGoals={handleSetGoals}
          />

          {/* Performance Summary Cards */}
          <PerformanceSummaryCards />

          {/* Smart AI Alerts */}
          <SmartAlerts onDismiss={(id) => console.log('Dismiss:', id)} />

          {/* AI Health Score - Prominent */}
          <PortfolioHealthScore />

          {/* Search & Filters */}
          <PortfolioFilters
            onSearch={(term) => console.log('Search:', term)}
            onFilter={(filter) => console.log('Filter:', filter)}
            onSort={(sort) => console.log('Sort:', sort)}
            onTimeRange={(range) => console.log('Time:', range)}
          />
          
          {/* Performance Chart */}
          <PortfolioPerformanceChart />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Asset Allocation */}
            <AssetAllocationPie />
            
            {/* Risk Analysis */}
            <RiskAnalysisPanel />
          </div>

          {/* Portfolio Comparison */}
          <PortfolioComparison />

          {/* Goal Tracker */}
          <GoalTracker />

          {/* Positions Table */}
          <PositionsTable />

          {/* Transaction History */}
          <TransactionHistory />
        </motion.div>
      )}
      
      {/* AI Insights Tab Content */}
      {activeTab === 'ai-insights' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Health Score */}
          <PortfolioHealthScore />
          
          {/* Position-Level Coaching */}
          <PositionCoaching positions={mockPositions} />
          
          {/* AI Recommendations */}
          <RecommendationsPanel />
        </motion.div>
      )}
      
      {/* Analysis Tab Content */}
      {activeTab === 'analysis' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Portfolio Comparison */}
          <PortfolioComparison />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Full Risk Analysis */}
            <RiskAnalysisPanel />
            
            {/* Asset Allocation */}
            <AssetAllocationPie />
          </div>
          
          {/* Recommendations */}
          <RecommendationsPanel />
        </motion.div>
      )}
      
      {/* History Tab Content */}
      {activeTab === 'history' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Performance History */}
          <PortfolioHistory />
          
          {/* Transaction History */}
          <TransactionHistory />
          
          {/* Positions Table */}
          <PositionsTable />
        </motion.div>
      )}
      
      {/* AI Copilot - Always visible */}
      <AICopilot />

      {/* Keyboard Shortcuts Helper */}
      <KeyboardShortcutsHelp />

      {/* Modals */}
      <AddPositionModal
        isOpen={showAddPosition}
        onClose={() => setShowAddPosition(false)}
        onAdd={handlePositionAdded}
      />

      <RebalanceModal
        isOpen={showRebalance}
        onClose={() => setShowRebalance(false)}
        onRebalance={handleRebalanceExecute}
      />

      <SetGoalsModal
        isOpen={showGoals}
        onClose={() => setShowGoals(false)}
        onSave={handleGoalSaved}
      />
      </div>
    </ErrorBoundary>
  );
};

export default EnhancedPortfolio;
