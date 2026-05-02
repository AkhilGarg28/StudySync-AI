import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../ui/Card';
import { containerVariants, itemVariants } from '../../utils/animations';

/**
 * Enhanced StatsGrid component with icons, trend indicators, and animations
 * 
 * @param {Object} props
 * @param {Array} props.items - Array of stat objects with label, value, icon, trend, and gradient
 * @param {string} props.className - Additional CSS classes
 * 
 * Validates: Requirements 3.1, 3.6, 12.3, 12.10, 20.1
 */
const StatsGrid = ({ items = [], className = '' }) => {
  return (
    <motion.div
      className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {items.map((stat, index) => {
        const Icon = stat.icon;
        const hasTrend = stat.trend && stat.trend.value !== undefined;
        const trendDirection = stat.trend?.direction || 'neutral';
        const trendValue = stat.trend?.value || 0;
        
        return (
          <motion.div key={index} variants={itemVariants}>
            <Card
              variant="elevated"
              padding="md"
              hoverable
              className="relative overflow-hidden"
            >
              {/* Gradient background */}
              {stat.gradient && (
                <div
                  className="absolute inset-0 opacity-5"
                  style={{
                    background: stat.gradient,
                  }}
                />
              )}
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon and Trend Row */}
                <div className="flex items-start justify-between mb-3">
                  {Icon && (
                    <div
                      className="p-2 rounded-lg"
                      style={{
                        background: stat.gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        opacity: 0.1,
                      }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{
                          color: stat.color || '#667eea',
                        }}
                      />
                    </div>
                  )}
                  
                  {/* Trend Indicator */}
                  {hasTrend && trendDirection !== 'neutral' && (
                    <div
                      className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                        trendDirection === 'up'
                          ? 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-900/20'
                          : 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20'
                      }`}
                    >
                      {trendDirection === 'up' ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      <span>{Math.abs(trendValue)}%</span>
                    </div>
                  )}
                </div>
                
                {/* Label */}
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  {stat.label}
                </div>
                
                {/* Value */}
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default StatsGrid;
