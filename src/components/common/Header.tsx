import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaBars, FaTimes, FaMapMarkerAlt, FaCalendarAlt, FaUserCircle, FaHeart } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <span className={`text-2xl font-bold ${scrolled ? 'text-[#007BFF]' : 'text-white'}`}>
              SportMap
            </span>
            <span className={`ml-2 font-light text-sm ${scrolled ? 'text-gray-600' : 'text-white'}`}>
              Annuaire Sportif
            </span>
          </motion.div>

          {/* Navigation pour desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLinks scrolled={scrolled} />
            
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.05 }}
            >
              <button className={`flex items-center px-4 py-2 rounded-full ${scrolled ? 'bg-[#007BFF] text-white' : 'bg-white/20 text-white backdrop-blur-md border border-white/30'} transition-all`}>
                <FaUserCircle className="mr-2" />
                <span>Connexion</span>
              </button>
            </motion.div>
          </nav>

          {/* Hamburger pour mobile */}
          <div className="md:hidden">
            <button 
              onClick={() => setMenuOpen(!menuOpen)} 
              className={`p-2 rounded-full ${scrolled ? 'text-[#007BFF]' : 'text-white'}`}
            >
              {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <motion.div 
          className="md:hidden bg-white shadow-lg py-4"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 flex flex-col space-y-4">
            <NavLinks scrolled={true} mobile={true} />
            <button className="flex items-center justify-center px-4 py-2 rounded-full bg-[#007BFF] text-white w-full">
              <FaUserCircle className="mr-2" />
              <span>Connexion</span>
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

interface NavLinksProps {
  scrolled: boolean;
  mobile?: boolean;
}

const NavLinks: React.FC<NavLinksProps> = ({ scrolled, mobile = false }) => {
  const baseClassName = `${mobile ? 'block py-2' : 'flex items-center'} ${scrolled ? 'text-gray-700 hover:text-[#007BFF]' : 'text-white hover:text-white/80'}`;
  
  const links = [
    { text: "Carte", icon: <FaMapMarkerAlt className={mobile ? "mr-2 inline" : "mr-2"} /> },
    { text: "Clubs", icon: <FaUserCircle className={mobile ? "mr-2 inline" : "mr-2"} /> },
    { text: "Événements", icon: <FaCalendarAlt className={mobile ? "mr-2 inline" : "mr-2"} /> },
    { text: "Favoris", icon: <FaHeart className={mobile ? "mr-2 inline" : "mr-2"} /> }
  ];
  
  return (
    <>
      {links.map((link, index) => (
        <motion.a 
          key={index}
          href="#" 
          className={baseClassName}
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          {link.icon}
          {link.text}
        </motion.a>
      ))}
    </>
  );
};

export default Header;
