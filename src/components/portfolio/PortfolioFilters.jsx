import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ArrowUpDown, Clock, AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react';

const PortfolioFilters = ({ onSearch, onFilter, onSort, onTimeRange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeSort, setActiveSort] = useState('pnl');
  const [activeTimeRange, setActiveTimeRange] = useState('1M');

  const filters = [
    { id: 'all', label: 'All', icon: null, bgColor: 'bg-accent', textColor: 'text-white' },
    { id: 'warning', label: 'Warning', icon: AlertTriangle, bgColor: 'bg-yellow-600', textColor: 'text-white' },
    { id: 'losing', label: 'Losing', icon: TrendingDown, bgColor: 'bg-red-600', textColor: 'text-white' },
    { id: 'high-risk', label: 'High Risk', icon: AlertTriangle, bgColor: 'bg-orange-600', textColor: 'text-white' }
  ];

  const sortOptions = [
    { id: 'pnl', label: 'P&L' },
    { id: 'size', label: 'Size' },
    { id: 'risk', label: 'Risk' },
    { id: 'date', label: 'Date' }
  ];

  const timeRanges = ['1D', '1W', '1M', '3M', 'YTD', 'All'];

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch?.(value);
  };

  const handleFilter = (filterId) => {
    setActiveFilter(filterId);
    onFilter?.(filterId);
  };

  const getFilterCount = (filterId) => {
    // Mock counts - in real app, this would be based on actual data
    const counts = {
      'all': 47,
      'warning': 8,
      'losing': 12,
      'high-risk': 5
    };
    return counts[filterId] || 0;
  };

  const handleSort = (sortId) => {
    setActiveSort(sortId);
    onSort?.(sortId);
  };

  const handleTimeRange = (range) => {
    setActiveTimeRange(range);
    onTimeRange?.(range);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 p-4 bg-card-bg rounded-xl border border-border-color"
    >
      {/* Search Bar */}
      <motion.div 
        className="relative"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          placeholder="Search positions (symbol, name, tags...)"
          className="w-full pl-10 pr-4 py-2.5 bg-primary-bg border border-border-color rounded-lg text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
        />
      </motion.div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Filter Buttons */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-secondary" />
          <div className="flex gap-2">
            {filters.map((filter, index) => {
              const Icon = filter.icon;
              const isActive = activeFilter === filter.id;
              return (
                <motion.button
                key={filter.id}
                onClick={() => handleFilter(filter.id)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                    isActive
                      ? `${filter.bgColor} ${filter.textColor} shadow-lg`
                    : 'bg-white/5 text-text-secondary hover:bg-white/10'
                }`}
              >
                  {Icon && <Icon className="w-4 h-4" />}
                  <span>{filter.label}</span>
                  <motion.span 
                    className={`ml-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                      isActive ? 'bg-white/20' : 'bg-white/10'
                    }`}
                    animate={{ scale: isActive ? [1, 1.2, 1] : 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {getFilterCount(filter.id)}
                  </motion.span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-text-secondary" />
          <select
            value={activeSort}
            onChange={(e) => handleSort(e.target.value)}
            className="px-3 py-1.5 bg-primary-bg border border-border-color rounded-lg text-sm font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                Sort by {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Time Range Pills */}
        <div className="flex items-center gap-2 ml-auto">
          <Clock className="w-4 h-4 text-text-secondary" />
          <div className="flex gap-1">
            {timeRanges.map((range, index) => (
              <motion.button
                key={range}
                onClick={() => handleTimeRange(range)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTimeRange === range
                    ? 'bg-accent text-white shadow-lg'
                    : 'bg-white/5 text-text-secondary hover:bg-white/10'
                }`}
              >
                {range}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Filters Summary */}
      <AnimatePresence>
      {(searchTerm || activeFilter !== 'all') && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-2 text-xs text-text-secondary overflow-hidden"
          >
          <span>Active filters:</span>
          {searchTerm && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="px-2 py-1 bg-white/5 rounded"
              >
              Search: "{searchTerm}"
              </motion.span>
          )}
          {activeFilter !== 'all' && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="px-2 py-1 bg-white/5 rounded"
              >
              Filter: {filters.find(f => f.id === activeFilter)?.label}
              </motion.span>
          )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            onClick={() => {
              setSearchTerm('');
              setActiveFilter('all');
              onSearch?.('');
              onFilter?.('all');
            }}
              className="ml-auto text-accent hover:underline font-bold"
          >
            Clear all
            </motion.button>
          </motion.div>
      )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PortfolioFilters;

