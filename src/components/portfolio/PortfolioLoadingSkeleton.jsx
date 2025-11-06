import React from 'react';
import { motion } from 'framer-motion';

const SkeletonCard = ({ className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className={`relative overflow-hidden bg-gradient-to-r from-white/5 via-white/10 to-white/5 rounded-lg ${className}`}
  >
    {/* Shimmer effect */}
    <motion.div
      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
      animate={{
        x: ['-100%', '100%']
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'linear'
      }}
      style={{ transform: 'translateX(-100%)' }}
    />
  </motion.div>
);

const PulseCircle = ({ delay = 0 }) => (
  <motion.div
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay, duration: 0.5 }}
    className="relative"
  >
    <motion.div
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.5, 0.8, 0.5]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
      className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center"
    >
      <div className="w-12 h-12 bg-blue-500/30 rounded-full" />
    </motion.div>
  </motion.div>
);

const PortfolioLoadingSkeleton = () => {
  return (
    <div className="min-h-screen bg-primary-bg p-6 space-y-6">
      {/* Header Skeleton */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-between"
      >
        <div className="space-y-3">
          <SkeletonCard className="h-8 w-48" delay={0.1} />
          <SkeletonCard className="h-4 w-64" delay={0.15} />
        </div>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonCard key={i} className="h-10 w-24" delay={0.1 + i * 0.05} />
          ))}
        </div>
      </motion.div>

      {/* Quick Actions Skeleton */}
      <SkeletonCard className="h-16 w-full" delay={0.3} />

      {/* Loading Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col items-center justify-center py-8"
      >
        <PulseCircle delay={0.5} />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-text-secondary text-sm mt-4 font-semibold"
        >
          Loading your portfolio...
        </motion.p>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ delay: 0.7, duration: 1.5, repeat: Infinity }}
          className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full mt-3"
        />
      </motion.div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <SkeletonCard key={i} className="h-32" delay={0.4 + i * 0.1} />
        ))}
      </div>

      {/* Chart Skeleton */}
      <SkeletonCard className="h-80 w-full" delay={0.8} />

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonCard className="h-96" delay={0.9} />
        <SkeletonCard className="h-96" delay={1.0} />
      </div>

      {/* Table Skeleton */}
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <SkeletonCard key={i} className="h-16 w-full" delay={1.1 + i * 0.05} />
        ))}
      </div>
    </div>
  );
};

export default PortfolioLoadingSkeleton;

