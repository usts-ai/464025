import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaMapMarkerAlt, FaCalendarAlt, FaRunning } from 'react-icons/fa';
import { regions } from '../../data/mockData';

const Hero: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'Tout', icon: <FaSearch /> },
    { id: 'clubs', name: 'Clubs', icon: <FaRunning /> },
    { id: 'lieux', name: 'Lieux', icon: <FaMapMarkerAlt /> },
    { id: 'evenements', name: 'Événements', icon: <FaCalendarAlt /> },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-r from-[#003366] to-[#007BFF] flex items-center">
      {/* Animated shapes in background */}
      <motion.div 
        className="absolute top-1/4 left-[10%] w-32 h-32 rounded-full bg-white/5 blur-xl"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 10, 0],
          y: [0, -10, 0],
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-[20%] w-64 h-64 rounded-full bg-white/5 blur-xl"
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <div className="container mx-auto px-4 z-10 pt-20">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Text Content */}
          <motion.div 
            className="w-full lg:w-1/2 text-white mb-12 lg:mb-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Trouvez votre <br className="hidden md:block" />
              <motion.span 
                className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-100"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                activité sportive
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-blue-100 mb-8 max-w-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Découvrez facilement les clubs, événements et lieux sportifs près de chez vous grâce à notre annuaire sportif complet.
            </motion.p>
            
            {/* Search Box */}
            <motion.div 
              className="bg-white rounded-xl shadow-2xl p-4 md:p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {/* Category tabs */}
              <div className="flex overflow-x-auto hide-scrollbar mb-4 pb-2 -mx-2">
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`mx-2 px-4 py-2 rounded-full flex items-center whitespace-nowrap ${
                      selectedCategory === category.id 
                        ? 'bg-[#007BFF] text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    } transition-colors`}
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name}
                  </motion.button>
                ))}
              </div>
              
              {/* Search inputs */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="flex-1">
                  <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">Recherche</label>
                  <div className="relative">
                    <input
                      type="text"
                      id="search"
                      placeholder="Nom du club, activité..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <div className="sm:w-2/5">
                  <label htmlFor="region" className="block text-sm font-medium text-gray-700 mb-1">Région</label>
                  <div className="relative">
                    <select
                      id="region"
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
                    >
                      <option value="">Toutes les régions</option>
                      {regions.map((region, index) => (
                        <option key={index} value={region}>{region}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <FaMapMarkerAlt className="text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 px-6 bg-gradient-to-r from-[#007BFF] to-[#00AEEF] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300"
                >
                  Rechercher
                </motion.button>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-center mt-6 text-sm text-blue-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <FaMapMarkerAlt className="mr-2" />
              <span>Déjà plus de 500 clubs et lieux sportifs référencés en Occitanie</span>
            </motion.div>
          </motion.div>
          
          {/* Image/Illustration */}
          <motion.div 
            className="w-full lg:w-1/2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative w-full max-w-lg">
              <motion.div
                className="absolute -top-4 -left-4 right-4 bottom-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-400"
                animate={{ 
                  rotate: [0, 2, 0, -2, 0],
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              <img 
                src="https://images.unsplash.com/photo-1526676338779-79f2cf0daf92?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Activité sportive" 
                className="relative w-full h-auto rounded-2xl shadow-xl"
              />
              
              {/* Floating elements */}
              <motion.div
                className="absolute -bottom-10 -left-10 bg-white rounded-xl shadow-lg p-4 flex items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                <div className="bg-blue-100 rounded-full p-3 mr-3">
                  <FaRunning className="text-blue-600 text-xl" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Sports disponibles</p>
                  <p className="font-semibold">+50 activités</p>
                </div>
              </motion.div>
              
              <motion.div
                className="absolute -top-5 -right-5 bg-white rounded-xl shadow-lg p-4"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center space-x-2">
                  <FaCalendarAlt className="text-blue-600" />
                  <span className="font-semibold text-sm">Événements à venir</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Consultez le calendrier</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
