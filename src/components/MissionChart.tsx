import React from 'react';
import { motion } from 'framer-motion';

interface Mission {
  statut: 'en_attente' | 'en_cours' | 'terminee';
}

interface MissionChartProps {
  missions: Mission[];
}

const MissionChart: React.FC<MissionChartProps> = ({ missions }) => {
  const stats = {
    enAttente: missions.filter(m => m.statut === 'en_attente').length,
    enCours: missions.filter(m => m.statut === 'en_cours').length,
    terminees: missions.filter(m => m.statut === 'terminee').length
  };

  const total = missions.length;

  const bars = [
    { label: 'En Attente', value: stats.enAttente, color: 'bg-yellow-500', percentage: (stats.enAttente / total) * 100 },
    { label: 'En Cours', value: stats.enCours, color: 'bg-red-500', percentage: (stats.enCours / total) * 100 },
    { label: 'Terminées', value: stats.terminees, color: 'bg-green-500', percentage: (stats.terminees / total) * 100 }
  ];

  return (
    <div className="space-y-4">
      {bars.map((bar, index) => (
        <motion.div
          key={bar.label}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">{bar.label}</span>
            <span className="text-sm font-bold text-gray-900">{bar.value}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${bar.percentage}%` }}
              transition={{ delay: index * 0.1 + 0.3, duration: 0.8, ease: 'easeOut' }}
              className={`h-full ${bar.color} rounded-full shadow-sm`}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">{bar.percentage.toFixed(0)}%</p>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-6 pt-6 border-t border-gray-200"
      >
        <div className="grid grid-cols-3 gap-4 text-center">
          {bars.map((bar) => (
            <div key={bar.label}>
              <div className={`w-8 h-8 ${bar.color} rounded-lg mx-auto mb-2 flex items-center justify-center`}>
                <span className="text-white font-bold text-sm">{bar.value}</span>
              </div>
              <p className="text-xs text-gray-600">{bar.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default MissionChart;
