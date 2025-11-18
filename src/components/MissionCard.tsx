import React from 'react';
import { motion } from 'framer-motion';

interface Mission {
  id: string;
  client: string;
  adresse: string;
  type: string;
  statut: 'en_attente' | 'en_cours' | 'terminee';
  chauffeur: string;
  heure: string;
  priorite: 'haute' | 'moyenne' | 'basse';
}

interface MissionCardProps {
  mission: Mission;
}

const MissionCard: React.FC<MissionCardProps> = ({ mission }) => {
  const getStatutColor = (statut: string) => {
    switch (statut) {
      case 'en_cours':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'terminee':
        return 'bg-green-100 text-green-700 border-green-300';
      default:
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    }
  };

  const getStatutLabel = (statut: string) => {
    switch (statut) {
      case 'en_cours':
        return 'En Cours';
      case 'terminee':
        return 'Terminée';
      default:
        return 'En Attente';
    }
  };

  const getPrioriteColor = (priorite: string) => {
    switch (priorite) {
      case 'haute':
        return 'bg-red-500';
      case 'moyenne':
        return 'bg-yellow-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
      className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {mission.client}
              </h3>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <span>📍</span>
                {mission.adresse}
              </p>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatutColor(mission.statut)}`}>
              {getStatutLabel(mission.statut)}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Type:</span>
              <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">
                {mission.type}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Chauffeur:</span>
              <span>{mission.chauffeur}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Heure:</span>
              <span>{mission.heure}</span>
            </div>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Priorité</span>
            <div className={`w-3 h-3 rounded-full ${getPrioriteColor(mission.priorite)}`} />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
          >
            Voir détails
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default MissionCard;
