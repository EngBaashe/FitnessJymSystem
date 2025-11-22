import React from 'react';
import { motion } from 'framer-motion';

const MiniChart = ({
  data = [],
  color = "from-blue-500/20 to-blue-500/60",
  labels = [],
  showValues = true,
  showTrend = true,
  type = 'count' // 'count' or 'currency'
}) => {
  if (!data.length) return null;

  const max = Math.max(...data);
  const min = Math.min(...data);

  // Calculate trend using linear regression slope
  const calculateTrend = (data) => {
    if (data.length < 2) return 0;

    const n = data.length;
    const sumX = (n * (n - 1)) / 2;
    const sumY = data.reduce((sum, val) => sum + val, 0);
    const sumXY = data.reduce((sum, val, index) => sum + val * index, 0);
    const sumXX = (n * (n - 1) * (2 * n - 1)) / 6;

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const avgValue = sumY / n;

    return avgValue !== 0 ? (slope / avgValue) * 100 : 0;
  };

  const trend = calculateTrend(data);
  const isPositive = trend > 0;
  const isNeutral = Math.abs(trend) < 1; // Consider < 1% as neutral

  // Generate default labels if not provided
  const defaultLabels = data.map((_, i) => `${i + 1}`);
  const chartLabels = labels.length ? labels : defaultLabels;

  // Format value display
  const formatValue = (value) => {
    if (type === 'currency') {
      return value >= 1000 ? `$${(value / 1000).toFixed(1)}k` : `$${value}`;
    }
    return value.toString();
  };

  return (
    <div className="w-full h-32 relative bg-gray-100/20 dark:bg-neutral-950/60 rounded-lg p-3">
      {/* Chart title and trend indicator */}
      <div className="flex items-center justify-between mb-2">
        <div className="text-[10px] text-gray-600 dark:text-neutral-400 font-medium flex items-center gap-1">
          {data.length > 1 && (
            <>
              <span className={`text-sm ${isPositive ? 'text-green-500 dark:text-green-400' : trend < 0 ? 'text-red-500 dark:text-red-400' : 'text-gray-600 dark:text-neutral-400'}`}>
                {isPositive ? '↗' : trend < 0 ? '↘' : '→'}
              </span>
              <span>{isNeutral ? '0.0' : Math.abs(trend).toFixed(1)}%</span>
            </>
          )}
        </div>
        <div className="text-[9px] text-gray-700 dark:text-neutral-500 font-medium">
          {type === 'currency' ? 'Revenue' : 'Registrations'}
        </div>
      </div>

      {/* Chart area with grid */}
      <div className="relative h-20">
        {/* Grid lines */}
        <div className="absolute inset-0">
          {[0, 0.25, 0.5, 0.75, 1].map((level, i) => (
            <div
              key={i}
              className="absolute w-full border-t border-gray-300/30 dark:border-neutral-800/30"
              style={{ top: `${level * 100}%` }}
            />
          ))}
        </div>

        {/* Bars */}
        <div className="absolute inset-0 flex items-end justify-between px-2">
          {data.map((value, index) => {
            const heightPercent = max > 0 ? (value / max) * 100 : 0;
            const barWidth = `${80 / data.length}%`; // 80% of container width divided by number of bars

            return (
              <motion.div
                key={index}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: `${heightPercent}%`, opacity: 1 }}
                transition={{
                  height: { duration: 0.8, delay: index * 0.1, ease: "easeOut" },
                  opacity: { duration: 0.3, delay: index * 0.1 }
                }}
                className="relative flex flex-col items-center justify-end"
                style={{ width: barWidth, minWidth: '8px' }}
              >
                {/* Value label above bar */}
                {showValues && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                    className="absolute -top-5 text-[9px] font-bold text-gray-800 dark:text-neutral-300 whitespace-nowrap"
                  >
                    {formatValue(value)}
                  </motion.div>
                )}

                {/* Bar with gradient */}
                <div
                  className={`w-full rounded-t-sm bg-gradient-to-t ${color} relative shadow-lg`}
                  style={{ height: '100%' }}
                >
                  {/* Bar highlight */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-white/40 rounded-t-sm" />
                  {/* Bar shadow */}
                  <div className="absolute inset-x-0 bottom-0 h-2 bg-black/20 rounded-b-sm blur-sm" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trend line overlay */}
        {showTrend && data.length > 1 && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
              d={`M ${data.map((value, index) => {
                const x = 8 + (index / (data.length - 1)) * (100 - 16); // Account for padding
                const y = 100 - ((value - min) / (max - min || 1)) * 100;
                return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}`}
              stroke={isPositive ? '#10b981' : trend < 0 ? '#ef4444' : '#6b7280'}
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="drop-shadow(0 0 4px rgba(0,0,0,0.3))"
            />
          </svg>
        )}
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between mt-2 px-2">
        {chartLabels.map((label, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.8 }}
            className="text-[8px] text-gray-600 dark:text-neutral-500 text-center flex-1"
          >
            {label}
          </motion.div>
        ))}
      </div>

      {/* Y-axis scale */}
      <div className="absolute left-1 top-8 bottom-6 flex flex-col justify-between text-[8px] text-gray-700 dark:text-neutral-600">
        <span>{formatValue(max)}</span>
        <span>{formatValue(Math.round(max * 0.67))}</span>
        <span>{formatValue(Math.round(max * 0.33))}</span>
        <span>{formatValue(min)}</span>
      </div>

      {/* Y-axis title */}
      <div className="absolute left-1 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] text-gray-600 dark:text-neutral-500 font-medium whitespace-nowrap">
        {type === 'currency' ? 'USD ($)' : 'Count'}
      </div>
    </div>
  );
};

export default MiniChart;