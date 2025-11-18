import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsCard from '../components/StatsCard';
import MissionCard from '../components/MissionCard';
import MapView from '../components/MapView';
import MissionChart from '../components/MissionChart';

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

const Dashboard: React.FC = () => {
  const [missions] = useState<Mission[]>([
    {
      id: '1',
      client: 'Jean Dupont',
      adresse: '123 Rue de la République, Paris',
      type: 'Remorquage',
      statut: 'en_cours',
      chauffeur: 'Pierre Martin',
      heure: '14:30',
      priorite: 'haute'
    },
    {
      id: '2',
      client: 'Marie Leclerc',
      adresse: '45 Avenue des Champs, Lyon',
      type: 'Dépannage',
      statut: 'en_attente',
      chauffeur: 'Luc Bernard',
      heure: '15:00',
      priorite: 'moyenne'
    },
    {
      id: '3',
      client: 'Paul Durand',
      adresse: '78 Boulevard Saint-Michel, Marseille',
      type: 'Remorquage',
      statut: 'terminee',
      chauffeur: 'Sophie Dubois',
      heure: '13:15',
      priorite: 'basse'
    },
    {
      id: '4',
      client: 'Claire Moreau',
      adresse: '12 Place Bellecour, Lyon',
      type: 'Dépannage',
      statut: 'en_cours',
      chauffeur: 'Thomas Petit',
      heure: '14:45',
      priorite: 'haute'
    },
    {
      id: '5',
      client: 'Antoine Rousseau',
      adresse: '56 Rue de Rivoli, Paris',
      type: 'Remorquage',
      statut: 'en_attente',
      chauffeur: 'Emma Laurent',
      heure: '16:00',
      priorite: 'moyenne'
    }
  ]);

  const [selectedFilter, setSelectedFilter] = useState<string>('toutes');
  const [stats, setStats] = useState({
    total: 0,
    enCours: 0,
    terminees: 0,
    enAttente: 0
  });

  useEffect(() => {
    setStats({
      total: missions.length,
      enCours: missions.filter(m => m.statut === 'en_cours').length,
      terminees: missions.filter(m => m.statut === 'terminee').length,
      enAttente: missions.filter(m => m.statut === 'en_attente').length
    });
  }, [missions]);

  const filteredMissions = selectedFilter === 'toutes' 
    ? missions 
    : missions.filter(m => m.statut === selectedFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-8 md:pt-28 md:pb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            Tableau de Bord
          </h1>
          <p className="text-gray-600 text-lg">
            Gestion des missions de dépannage en temps réel
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8"
        >
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Total Missions"
              value={stats.total}
              icon="📊"
              color="bg-blue-500"
              gradient="from-blue-500 to-blue-600"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="En Cours"
              value={stats.enCours}
              icon="🚗"
              color="bg-red-500"
              gradient="from-red-500 to-red-600"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Terminées"
              value={stats.terminees}
              icon="✅"
              color="bg-green-500"
              gradient="from-green-500 to-green-600"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="En Attente"
              value={stats.enAttente}
              icon="⏳"
              color="bg-yellow-500"
              gradient="from-yellow-500 to-yellow-600"
            />
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Missions Actives
                </h2>
                <div className="flex flex-wrap gap-2">
                  {['toutes', 'en_attente', 'en_cours', 'terminee'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setSelectedFilter(filter)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        selectedFilter === filter
                          ? 'bg-blue-600 text-white shadow-lg scale-105'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {filter === 'toutes' ? 'Toutes' : 
                       filter === 'en_attente' ? 'En Attente' :
                       filter === 'en_cours' ? 'En Cours' : 'Terminées'}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                <AnimatePresence mode="wait">
                  {filteredMissions.map((mission, index) => (
                    <motion.div
                      key={mission.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <MissionCard mission={mission} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Géolocalisation
              </h2>
              <MapView missions={missions.filter(m => m.statut === 'en_cours')} />
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Statistiques
              </h2>
              <MissionChart missions={missions} />
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
