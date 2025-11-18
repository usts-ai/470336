import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: number;
  icon: string;
  color: string;
  gradient: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, gradient }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className={`bg-gradient-to-br ${gradient} rounded-2xl shadow-xl p-6 text-white relative overflow-hidden`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-4xl">{icon}</span>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
          >
            <span className="text-2xl font-bold">{value}</span>
          </motion.div>
        </div>
        <h3 className="text-lg font-semibold opacity-90">{title}</h3>
      </div>
    </motion.div>
  );
};

export default StatsCard;
