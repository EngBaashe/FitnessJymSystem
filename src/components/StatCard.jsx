import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ label, value, delta, trend, index }) => {
  const isUp = trend === 'up';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className="relative rounded-2xl border border-neutral-900 bg-gradient-to-b from-neutral-950 to-black/90 px-4 py-3 app-gradient-border overflow-hidden"
    >
      <div className="relative z-10 flex flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
            {label}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] border ${
              isUp 
                ? 'border-emerald-500/40 text-emerald-400' 
                : 'border-red-500/40 text-red-400'
            }`}
          >
            {isUp ? '▲' : '▼'} {delta}
          </span>
        </div>
        
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-semibold tracking-tight">
            {value}
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -top-10 -right-10 h-20 w-20 rounded-full border border-neutral-800" />
        <div className="absolute -bottom-8 -left-4 h-16 w-16 border border-neutral-900 rounded-full" />
      </div>
    </motion.div>
  );
};

export default StatCard;