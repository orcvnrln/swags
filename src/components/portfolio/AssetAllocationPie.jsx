import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, TrendingDown, LayoutGrid } from 'lucide-react';
import AssetDetailModal from './AssetDetailModal';

const mockAllocationData = [
  { name: 'Stocks', value: 45000, percentage: 35.4, change: 5.2, color: '#60A5FA' }, // Brighter blue
  { name: 'Crypto', value: 38000, percentage: 29.9, change: 12.8, color: '#FBBF24' }, // Brighter orange
  { name: 'Forex', value: 25000, percentage: 19.7, change: -2.1, color: '#34D399' }, // Brighter green
  { name: 'Commodities', value: 12000, percentage: 9.4, change: 3.5, color: '#A78BFA' }, // Brighter purple
  { name: 'Bonds', value: 7000, percentage: 5.5, change: 1.2, color: '#9CA3AF' }, // Lighter gray
];

const AssetAllocationPie = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [viewMode, setViewMode] = useState('both'); // 'pie', 'bar', 'both'
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const totalValue = mockAllocationData.reduce((sum, item) => sum + item.value, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card-bg border border-border-color rounded-lg p-3 shadow-xl">
          <p className="text-sm font-bold text-text-primary mb-2">{data.name}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-text-secondary">Value:</span>
              <span className="text-sm font-bold text-text-primary">
                ${data.value.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-text-secondary">Allocation:</span>
              <span className="text-sm font-bold text-text-primary">
                {data.percentage}%
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-text-secondary">Change:</span>
              <span className={`text-sm font-bold ${data.change >= 0 ? 'text-positive' : 'text-negative'}`}>
                {data.change >= 0 ? '+' : ''}{data.change}%
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const handleAssetClick = (assetData) => {
    setSelectedAsset(assetData);
    setShowDetailModal(true);
  };

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percentage, index }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (percentage < 5) return null; // Don't show label for small slices

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="text-xs font-bold"
      >
        {`${percentage}%`}
      </text>
    );
  };

  return (
    <>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
        className="bg-slate-800/40 backdrop-blur-sm border border-slate-800/30 rounded-2xl p-6 shadow-xl"
    >
      {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
        <h3 className="text-lg font-bold text-text-primary mb-1">Asset Allocation</h3>
        <p className="text-xs text-text-secondary">
              Click any asset to view detailed breakdown
        </p>
      </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('pie')}
              className={`p-2 rounded transition-all ${
                viewMode === 'pie' ? 'bg-accent text-white' : 'text-text-secondary hover:bg-white/10'
              }`}
              title="Pie Chart"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('bar')}
              className={`p-2 rounded transition-all ${
                viewMode === 'bar' ? 'bg-accent text-white' : 'text-text-secondary hover:bg-white/10'
              }`}
              title="Bar Chart"
            >
              <TrendingUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('both')}
              className={`px-3 py-2 rounded text-xs font-bold transition-all ${
                viewMode === 'both' ? 'bg-accent text-white' : 'text-text-secondary hover:bg-white/10'
              }`}
            >
              Both
            </button>
          </div>
        </div>

        {/* Charts Container */}
        <div className={`grid ${viewMode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'} gap-6 mb-4`}>
          {/* Pie Chart */}
          {(viewMode === 'pie' || viewMode === 'both') && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="h-80"
            >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={mockAllocationData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={CustomLabel}
              outerRadius={120}
              innerRadius={60}
              fill="#8884d8"
              dataKey="value"
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
                    animationBegin={0}
                    animationDuration={800}
                    animationEasing="ease-out"
            >
              {mockAllocationData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  opacity={activeIndex === null || activeIndex === index ? 1 : 0.5}
                        onClick={() => handleAssetClick(entry)}
                  style={{ 
                          filter: activeIndex === index ? 'brightness(1.2) drop-shadow(0 0 8px currentColor)' : 'none',
                          transition: 'all 0.3s',
                          cursor: 'pointer',
                          transform: activeIndex === index ? 'scale(1.05)' : 'scale(1)',
                  }}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
            </motion.div>
          )}

          {/* Bar Chart */}
          {(viewMode === 'bar' || viewMode === 'both') && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="h-80"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockAllocationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#9CA3AF" 
                    tick={{ fontSize: 11 }}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#9CA3AF" 
                    tick={{ fontSize: 11 }}
                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="value" 
                    radius={[8, 8, 0, 0]}
                    animationBegin={0}
                    animationDuration={1000}
                    animationEasing="ease-in-out"
                    onMouseEnter={(data, index) => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                    onClick={(data) => handleAssetClick(data)}
                    cursor="pointer"
                  >
                    {mockAllocationData.map((entry, index) => (
                      <Cell 
                        key={`bar-${index}`} 
                        fill={entry.color}
                        opacity={activeIndex === null || activeIndex === index ? 1 : 0.5}
                        style={{ 
                          filter: activeIndex === index ? 'brightness(1.2)' : 'none',
                          transition: 'all 0.3s'
                        }}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          )}
      </div>

      {/* Legend */}
      <div className="space-y-2">
        {mockAllocationData.map((item, index) => (
          <motion.button
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
              onClick={() => handleAssetClick(item)}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
              activeIndex === index 
                  ? 'bg-white/10 ring-1 ring-white/20 scale-105' 
                  : 'bg-white/5 hover:bg-white/10 hover:scale-102'
            }`}
          >
            <div className="flex items-center gap-3">
                <motion.div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
                  animate={{ scale: activeIndex === index ? 1.3 : 1 }}
                  transition={{ duration: 0.2 }}
              />
              <span className="text-sm font-semibold text-text-primary">{item.name}</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-bold text-text-primary">
                  ${item.value.toLocaleString()}
                </p>
                <p className="text-xs text-text-secondary">
                  {item.percentage}%
                </p>
              </div>
              
                <motion.div 
                  className={`flex items-center gap-1 text-xs font-semibold ${
                item.change >= 0 ? 'text-positive' : 'text-negative'
                  }`}
                  animate={{ scale: activeIndex === index ? 1.1 : 1 }}
                  transition={{ duration: 0.2 }}
                >
                {item.change >= 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>{item.change >= 0 ? '+' : ''}{item.change}%</span>
                </motion.div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Total */}
        <motion.div 
          className="mt-4 pt-4 border-t border-border-color"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-text-secondary">Total Portfolio Value</span>
          <span className="text-lg font-bold text-text-primary">
            ${totalValue.toLocaleString()}
          </span>
        </div>
        </motion.div>
    </motion.div>

      {/* Asset Detail Modal */}
      <AssetDetailModal 
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        assetData={selectedAsset}
      />
    </>
  );
};

export default AssetAllocationPie;
