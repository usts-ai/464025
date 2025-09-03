import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaPhone, FaGlobe } from 'react-icons/fa';
import { clubs } from '../../data/mockData';

const ClubsPopulaires: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Clubs sportifs populaires
          </h2>
          <p className="text-gray-600 text-lg">
            Découvrez les clubs sportifs les mieux notés près de chez vous
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {clubs.map((club) => (
            <motion.div 
              key={club.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={club.image} 
                  alt={club.nom} 
                  className="w-full h-full object-cover transition-all hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-medium">{club.sport}</span>
                </div>
                <div className="absolute top-4 right-4 flex items-center bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full">
                  <FaStar className="text-yellow-500 mr-1" />
                  <span className="text-sm font-medium">{club.notation}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{club.nom}</h3>
                
                <div className="flex items-center text-gray-500 mb-4">
                  <FaMapMarkerAlt className="mr-1" />
                  <span className="text-sm">{club.ville}, {club.region}</span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {club.description}
                </p>
                
                <div className="pt-4 border-t border-gray-100 grid grid-cols-2 gap-2">
                  <a 
                    href={`tel:${club.telephone}`}
                    className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm hover:bg-gray-200 transition-colors"
                  >
                    <FaPhone className="mr-2" />
                    Appeler
                  </a>
                  <a 
                    href={club.siteWeb} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-4 py-2 bg-[#007BFF] text-white rounded-md text-sm hover:bg-blue-700 transition-colors"
                  >
                    <FaGlobe className="mr-2" />
                    Site web
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#003366] to-[#007BFF] text-white rounded-full shadow-md hover:shadow-lg transition-all"
          >
            Explorer tous les clubs
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ClubsPopulaires;
