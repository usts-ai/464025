import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaEuroSign } from 'react-icons/fa';
import { evenements } from '../../data/mockData';

const ProchainEvenements: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const cardVariants = {
    selected: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20
      }
    },
    notSelected: (custom: number) => ({
      scale: 0.95,
      opacity: 0.7,
      y: custom * 10,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20
      }
    })
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % evenements.length);
  };

  const handlePrev = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === 0 ? evenements.length - 1 : prevIndex - 1
    );
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Prochains événements sportifs
          </h2>
          <p className="text-gray-600 text-lg">
            Participez aux événements sportifs à venir dans votre région
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Cards container */}
            <div className="relative h-[500px] md:h-[400px]">
              {evenements.map((evenement, index) => {
                const distance = Math.abs(activeIndex - index);
                const isActive = index === activeIndex;

                return (
                  <motion.div
                    key={evenement.id}
                    custom={distance}
                    variants={cardVariants}
                    initial="notSelected"
                    animate={isActive ? "selected" : "notSelected"}
                    className={`absolute top-0 left-0 right-0 overflow-hidden bg-white rounded-2xl shadow-xl transition-all ${
                      isActive ? 'z-20' : 'z-10'
                    }`}
                    style={{
                      transformOrigin: 'center',
                      transform: `translateX(${(index - activeIndex) * 100}%)`
                    }}
                  >
                    <div className="flex flex-col md:flex-row h-full">
                      {/* Image */}
                      <div className="md:w-2/5 h-48 md:h-auto relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-10"></div>
                        <img 
                          src={evenement.image} 
                          alt={evenement.titre} 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center z-20">
                          <FaCalendarAlt className="text-[#007BFF] mr-2" />
                          <span className="text-sm font-semibold">{formatDate(evenement.date)}</span>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="md:w-3/5 p-6 md:p-8 flex flex-col">
                        <div className="flex-1">
                          <div className="flex items-center text-sm text-gray-500 mb-2">
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                              {evenement.sport}
                            </span>
                            <div className="flex items-center ml-4">
                              <FaMapMarkerAlt className="text-gray-400 mr-1" />
                              <span>{evenement.lieu}</span>
                            </div>
                          </div>
                          
                          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">{evenement.titre}</h3>
                          <p className="text-gray-600 mb-4">{evenement.description}</p>
                          
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                              <FaEuroSign className="text-gray-500 mr-1" />
                              <span className="font-semibold">
                                {evenement.prix === 0 ? 'Gratuit' : `${evenement.prix} €`}
                              </span>
                            </div>
                            <div>
                              <span className="text-gray-500">Organisé par: </span>
                              <span className="font-semibold">{evenement.organisateur}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6 flex flex-col sm:flex-row items-center sm:justify-between pt-4 border-t border-gray-100">
                          <div className="text-sm text-gray-500 mb-4 sm:mb-0">
                            Voir l'événement sur la carte
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-2 bg-gradient-to-r from-[#003366] to-[#007BFF] text-white rounded-full shadow-md hover:shadow-lg transition-all"
                          >
                            S'inscrire
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
            {/* Navigation arrows */}
            <div className="absolute top-1/2 left-0 right-0 flex justify-between items-center -translate-y-1/2 z-30 px-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePrev}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg flex items-center justify-center focus:outline-none"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleNext}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg flex items-center justify-center focus:outline-none"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
            
            {/* Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {evenements.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeIndex 
                      ? 'bg-[#007BFF] w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Voir l'événement ${index + 1}`}
                />
              ))}
            </div>
          </div>
          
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
              className="inline-flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full transition-colors"
            >
              <FaCalendarAlt className="mr-2" />
              Voir tous les événements
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProchainEvenements;
