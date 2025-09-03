import React from 'react';
import { motion } from 'framer-motion';
import { sports } from '../../data/mockData';

const SportCategories: React.FC = () => {
  // Variants pour animations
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
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Découvrez toutes les activités sportives
          </h2>
          <p className="text-gray-600 text-lg">
            Explorez plus de 50 sports et activités physiques disponibles dans notre annuaire
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {sports.map((sport) => (
            <motion.div
              key={sport.id}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.05 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-4 text-center"
            >
              <div 
                className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3"
                style={{ backgroundColor: `${sport.couleur}20` }}
              >
                <motion.div
                  whileHover={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="text-3xl"
                  style={{ color: sport.couleur }}
                >
                  {getSportIcon(sport.nom)}
                </motion.div>
              </div>
              <h3 className="font-medium text-gray-800">{sport.nom}</h3>
            </motion.div>
          ))}

          {/* Bouton "Voir plus" */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.05 }}
            className="bg-gradient-to-r from-[#003366] to-[#007BFF] rounded-2xl shadow-md hover:shadow-xl transition-all p-4 text-center flex flex-col items-center justify-center text-white"
          >
            <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3 bg-white/20">
              <span className="text-2xl">+</span>
            </div>
            <h3 className="font-medium">Voir tous</h3>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Fonction pour associer des icônes aux sports (simulées ici par des emojis)
const getSportIcon = (sportName: string): string => {
  const icons: Record<string, string> = {
    'Football': '⚽',
    'Basketball': '🏀',
    'Tennis': '🎾',
    'Natation': '🏊',
    'Athlétisme': '🏃',
    'Cyclisme': '🚴',
    'Yoga': '🧘',
    'Randonnée': '🥾',
  };
  
  return icons[sportName] || '🏆';
};

export default SportCategories;
