import React from 'react';
import { motion } from 'framer-motion';
import { FaGooglePlay, FaApple, FaMobileAlt } from 'react-icons/fa';

const DownloadCTA: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-[#003366] to-[#007BFF] text-white overflow-hidden relative">
      {/* Formes décoratives en arrière-plan */}
      <motion.div 
        className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          repeatType: "loop"
        }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          rotate: [360, 270, 180, 90, 0],
        }}
        transition={{ 
          duration: 15,
          repeat: Infinity,
          repeatType: "loop"
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Contenu texte */}
          <motion.div 
            className="lg:w-1/2 mb-12 lg:mb-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Téléchargez l'application mobile SportMap
            </motion.h2>
            
            <motion.p 
              className="text-lg md:text-xl text-blue-100 mb-8 max-w-lg"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Accédez à toutes les fonctionnalités où que vous soyez. Trouvez des activités sportives, recevez des notifications pour les événements à venir et créez votre réseau sportif.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center bg-white text-gray-800 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <FaGooglePlay className="text-2xl mr-3" />
                <div className="text-left">
                  <div className="text-xs">Télécharger sur</div>
                  <div className="text-lg font-semibold">Google Play</div>
                </div>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center bg-white text-gray-800 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <FaApple className="text-2xl mr-3" />
                <div className="text-left">
                  <div className="text-xs">Télécharger sur</div>
                  <div className="text-lg font-semibold">App Store</div>
                </div>
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="mt-8 flex items-center text-sm text-blue-100"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <FaMobileAlt className="mr-2" />
              <span>Disponible sur iOS et Android</span>
            </motion.div>
          </motion.div>
          
          {/* Image du smartphone */}
          <motion.div 
            className="lg:w-1/2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="relative">
              {/* Effet de lumière derrière le téléphone */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[90%] bg-blue-400/20 rounded-full blur-3xl"></div>
              
              {/* Image du téléphone */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="relative"
              >
                <div className="max-w-[300px] md:max-w-[400px] rounded-[40px] overflow-hidden border-8 border-gray-800 shadow-2xl relative z-10">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                    alt="Application SportMap sur smartphone" 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Notch du téléphone */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl"></div>
                </div>
              </motion.div>
              
              {/* Éléments flottants */}
              <motion.div
                className="absolute top-[10%] -left-10 bg-white rounded-xl shadow-lg p-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.5 }}
                animate={{ y: [0, -5, 0] }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-blue-600 text-lg font-bold">+500</div>
                <div className="text-xs text-gray-600">Clubs</div>
              </motion.div>
              
              <motion.div
                className="absolute bottom-[20%] -right-6 bg-white rounded-xl shadow-lg p-3"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.5 }}
                animate={{ y: [0, 5, 0] }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-3 h-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  ))}
                </div>
                <div className="text-xs text-gray-600">4.8 / 5</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DownloadCTA;
