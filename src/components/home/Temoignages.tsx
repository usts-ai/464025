import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

interface Temoignage {
  id: number;
  nom: string;
  role: string;
  photo: string;
  texte: string;
  note: number;
}

const temoignages: Temoignage[] = [
  {
    id: 1,
    nom: 'Sophie Martin',
    role: 'Sportive amateur',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    texte: "Grâce à SportMap, j'ai découvert un club de tennis près de chez moi que je ne connaissais pas ! L'application est vraiment intuitive et les informations sont mises à jour régulièrement.",
    note: 5
  },
  {
    id: 2,
    nom: 'Thomas Durand',
    role: 'Entraîneur de basketball',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    texte: "En tant qu'entraîneur, SportMap m'aide à promouvoir mon club et à attirer de nouveaux membres. La visibilité offerte par l'application est un vrai plus pour développer notre activité.",
    note: 4
  },
  {
    id: 3,
    nom: 'Léa Bernard',
    role: 'Responsable d\'association sportive',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    texte: "L'organisation d'événements sportifs est devenue beaucoup plus simple. Nous touchons un public plus large et l'interface de gestion est très pratique pour mettre à jour nos informations.",
    note: 5
  },
  {
    id: 4,
    nom: 'Nicolas Petit',
    role: 'Sportif régulier',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    texte: "J'utilise SportMap quotidiennement pour trouver des lieux où pratiquer mes activités préférées quand je voyage. La carte interactive est très précise et les filtres sont vraiment utiles.",
    note: 5
  }
];

const Temoignages: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex(prev => (prev === 0 ? temoignages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev === temoignages.length - 1 ? 0 : prev + 1));
  };

  const renderStars = (note: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg 
        key={i} 
        className={`w-5 h-5 ${i < note ? 'text-yellow-500' : 'text-gray-300'}`} 
        fill="currentColor" 
        viewBox="0 0 20 20" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
      </svg>
    ));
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
            Ce que disent nos utilisateurs
          </h2>
          <p className="text-gray-600 text-lg">
            Découvrez les expériences de notre communauté avec SportMap
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Testimonial container */}
            <motion.div 
              className="bg-white rounded-2xl shadow-xl p-6 md:p-10 relative overflow-hidden"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Decorative elements */}
              <div className="absolute top-6 left-6 text-blue-100 opacity-50">
                <FaQuoteLeft size={40} />
              </div>
              <div className="absolute bottom-6 right-6 text-blue-100 opacity-50">
                <FaQuoteRight size={40} />
              </div>
              
              {/* Testimonial content */}
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-center">
                  <motion.div 
                    className="md:w-1/3 mb-6 md:mb-0 md:pr-8 flex flex-col items-center text-center"
                    key={`image-${currentIndex}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="w-28 h-28 rounded-full overflow-hidden mb-4 border-4 border-blue-100">
                      <img 
                        src={temoignages[currentIndex].photo} 
                        alt={temoignages[currentIndex].nom} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">{temoignages[currentIndex].nom}</h3>
                    <p className="text-blue-600 mb-2">{temoignages[currentIndex].role}</p>
                    <div className="flex">
                      {renderStars(temoignages[currentIndex].note)}
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="md:w-2/3 md:pl-8 md:border-l border-gray-200"
                    key={`text-${currentIndex}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="text-gray-600 text-lg italic leading-relaxed">
                      {temoignages[currentIndex].texte}
                    </p>
                  </motion.div>
                </div>
              </div>
              
              {/* Navigation dots */}
              <div className="flex justify-center mt-8 space-x-2">
                {temoignages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentIndex 
                        ? 'bg-blue-600 w-8' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Témoignage ${index + 1}`}
                  />
                ))}
              </div>
            </motion.div>
            
            {/* Navigation arrows */}
            <div className="absolute top-1/2 left-0 right-0 flex justify-between items-center -translate-y-1/2 px-2 md:px-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePrevious}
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
          </div>
          
          {/* Call to action */}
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
              Rejoindre la communauté
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Temoignages;
