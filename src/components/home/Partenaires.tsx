import React from 'react';
import { motion } from 'framer-motion';
import { partenaires } from '../../data/mockData';

const Partenaires: React.FC = () => {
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
            Nos partenaires
          </h2>
          <p className="text-gray-600 text-lg">
            Ils nous font confiance pour promouvoir le sport en France
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {partenaires.map((partenaire) => (
            <motion.div 
              key={partenaire.id}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)' }}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center transition-all"
            >
              <div className="h-32 w-32 mb-6 overflow-hidden rounded-full">
                <img 
                  src={partenaire.logo} 
                  alt={partenaire.nom} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <h3 className="text-xl font-bold mb-2 text-gray-800">{partenaire.nom}</h3>
              <p className="text-gray-600 mb-4">{partenaire.description}</p>
              
              <motion.a
                href={partenaire.siteWeb}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-auto inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors text-sm font-medium"
              >
                Visiter le site
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-16 bg-white rounded-xl shadow-lg p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/3 mb-8 md:mb-0 md:pr-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                Devenez partenaire de SportMap
              </h3>
              <p className="text-gray-600 mb-6">
                Rejoignez notre réseau de partenaires et bénéficiez d'une visibilité accrue auprès de la communauté sportive en France. Nous proposons différentes options de partenariat adaptées à vos besoins.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-[#003366] to-[#007BFF] text-white rounded-full shadow-md hover:shadow-lg transition-all"
              >
                Nous contacter
              </motion.button>
            </div>
            
            <div className="md:w-1/3">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">200+</div>
                  <div className="text-sm text-gray-600">Partenaires</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">50k+</div>
                  <div className="text-sm text-gray-600">Utilisateurs</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">13</div>
                  <div className="text-sm text-gray-600">Régions</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">24/7</div>
                  <div className="text-sm text-gray-600">Support</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partenaires;
