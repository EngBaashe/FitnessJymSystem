import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ label, value, delta, trend, index, color }) => {
  const isUp = trend === 'up';

  const colorClasses = {
    blue: "bg-gradient-to-b from-blue-50 to-blue-100/90 dark:from-blue-950/50 dark:to-blue-900/30 border-blue-200 dark:border-blue-800",
    green: "bg-gradient-to-b from-green-50 to-green-100/90 dark:from-green-950/50 dark:to-green-900/30 border-green-200 dark:border-green-800",
    orange: "bg-gradient-to-b from-orange-50 to-orange-100/90 dark:from-orange-950/50 dark:to-orange-900/30 border-orange-200 dark:border-orange-800",
    purple: "bg-gradient-to-b from-purple-50 to-purple-100/90 dark:from-purple-950/50 dark:to-purple-900/30 border-purple-200 dark:border-purple-800"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className={`relative rounded-2xl border ${colorClasses[color] || "bg-gradient-to-b from-gray-50 to-white/90 dark:from-neutral-950 dark:to-black/90 border-gray-200 dark:border-neutral-900"} px-4 py-3 app-gradient-border overflow-hidden hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-neutral-900/50 transition-shadow cursor-pointer`}
    >
      <div className="relative z-10 flex flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[11px] uppercase tracking-[0.16em] text-gray-700 dark:text-neutral-500">
            {label}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] border ${isUp
                ? 'border-emerald-500/60 text-emerald-600 dark:border-emerald-500/40 dark:text-emerald-400'
                : 'border-red-500/60 text-red-600 dark:border-red-500/40 dark:text-red-400'
              }`}
          >
            {isUp ? '▲' : '▼'} {delta}
          </span>
        </div>

        <div className="flex items-baseline gap-1">
           <span className="text-fluid-xl font-semibold tracking-tight text-gray-900 dark:text-white">
             {value}
           </span>
         </div>
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -top-10 -right-10 h-20 w-20 rounded-full border border-gray-300 dark:border-neutral-800" />
        <div className="absolute -bottom-8 -left-4 h-16 w-16 border border-gray-200 dark:border-neutral-900 rounded-full" />
      </div>
    </motion.div>
  );
};

export default StatCard;