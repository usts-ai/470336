import React from 'react';
import { motion } from 'framer-motion';

interface Mission {
  id: string;
  client: string;
  adresse: string;
  statut: string;
}

interface MapViewProps {
  missions: Mission[];
}

const MapView: React.FC<MapViewProps> = ({ missions }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative h-64 md:h-80 rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100"
    >
      <img
        src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format"
        alt="Carte géographique des missions"
        className="w-full h-full object-cover opacity-60"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
          >
            <span className="text-2xl">📍</span>
          </motion.div>
          <p className="text-white font-semibold text-lg mb-2">
            {missions.length} Mission{missions.length > 1 ? 's' : ''} Active{missions.length > 1 ? 's' : ''}
          </p>
          <p className="text-white/80 text-sm">
            Suivi en temps réel
          </p>
        </div>
      </div>

      {missions.map((mission, index) => (
        <motion.div
          key={mission.id}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
          className="absolute"
          style={{
            top: `${20 + index * 25}%`,
            left: `${30 + index * 15}%`
          }}
        >
          <div className="relative">
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse shadow-lg" />
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
              {mission.client}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default MapView;
