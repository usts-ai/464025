import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer: React.FC = () => {
  const socialIcons = [
    { icon: <FaFacebook />, color: '#1877F2' },
    { icon: <FaTwitter />, color: '#1DA1F2' },
    { icon: <FaInstagram />, color: '#E1306C' },
    { icon: <FaYoutube />, color: '#FF0000' }
  ];

  const footerLinks = [
    {
      title: 'Découvrir',
      links: [
        { text: 'Clubs sportifs', url: '#' },
        { text: 'Événements', url: '#' },
        { text: 'Lieux sportifs', url: '#' },
        { text: 'Partenaires', url: '#' }
      ]
    },
    {
      title: 'Informations',
      links: [
        { text: 'À propos', url: '#' },
        { text: 'Comment ça marche', url: '#' },
        { text: 'FAQ', url: '#' },
        { text: 'Contactez-nous', url: '#' }
      ]
    },
    {
      title: 'Légal',
      links: [
        { text: 'Conditions d\'utilisation', url: '#' },
        { text: 'Politique de confidentialité', url: '#' },
        { text: 'Cookies', url: '#' },
        { text: 'Mentions légales', url: '#' }
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-r from-[#003366] to-[#007BFF] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="lg:col-span-1">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="mb-4"
            >
              <h2 className="text-2xl font-bold">SportMap</h2>
              <span className="text-sm text-blue-200">Annuaire Sportif</span>
            </motion.div>
            <p className="text-sm text-gray-300 mb-6">
              Découvrez facilement les clubs sportifs, événements et lieux sportifs en Occitanie et partout en France.
            </p>
            
            <div className="flex space-x-4 mb-6">
              {socialIcons.map((item, index) => (
                <motion.a 
                  key={index} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  whileHover={{ 
                    scale: 1.2,
                    backgroundColor: item.color,
                    transition: { duration: 0.3 }
                  }}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </div>
          
          {/* Links */}
          {footerLinks.map((section, idx) => (
            <div key={idx} className="lg:col-span-1">
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <motion.a 
                      href={link.url}
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {link.text}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Contact */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-300">
            <div className="flex items-center">
              <FaMapMarkerAlt className="mr-2 text-blue-300" />
              <span>123 Avenue du Sport, 34000 Montpellier</span>
            </div>
            <div className="flex items-center">
              <FaPhone className="mr-2 text-blue-300" />
              <span>+33 4 XX XX XX XX</span>
            </div>
            <div className="flex items-center">
              <FaEnvelope className="mr-2 text-blue-300" />
              <span>contact@sportmap.fr</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} SportMap - Annuaire Sportif. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
