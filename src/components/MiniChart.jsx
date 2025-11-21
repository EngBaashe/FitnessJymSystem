import React from 'react';
import { motion } from 'framer-motion';

const dummyData = [12, 16, 11, 18, 22, 20, 26, 24];

const MiniChart = () => {
  const max = Math.max(...dummyData);

  return (
    <div className="w-full h-20 flex items-end gap-1.5">
      {dummyData.map((value, index) => (
        <motion.div
          key={index}
          initial={{ height: 0 }}
          animate={{ height: `${(value / max) * 100}%` }}
          transition={{ duration: 0.4, delay: index * 0.03 }}
          className="flex-1 rounded-full bg-gradient-to-t from-white/5 to-white/40"
        />
      ))}
    </div>
  );
};

export default MiniChart;