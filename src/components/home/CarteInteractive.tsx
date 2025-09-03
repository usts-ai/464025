import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { FaFilter, FaMapMarkedAlt, FaRunning, FaSwimmer, FaBasketballBall, FaBiking } from 'react-icons/fa';
import { clubs, lieuxSportifs } from '../../data/mockData';

// Import nécessaire pour le style de Leaflet
import 'leaflet/dist/leaflet.css';

const CarteInteractive: React.FC = () => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [mapView, setMapView] = useState('tous');
  
  // Centre de la carte par défaut (Occitanie)
  const mapCenter = [43.611, 3.877]; // Montpellier comme point central
  
  // Définition des icônes personnalisées pour les marqueurs
  const clubIcon = new Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
  
  const lieuIcon = new Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });

  const filters = [
    { id: 'football', name: 'Football', icon: <FaRunning /> },
    { id: 'basketball', name: 'Basketball', icon: <FaBasketballBall /> },
    { id: 'natation', name: 'Natation', icon: <FaSwimmer /> },
    { id: 'cyclisme', name: 'Cyclisme', icon: <FaBiking /> },
  ];

  const toggleFilter = (filterId: string) => {
    setActiveFilters(prev => 
      prev.includes(filterId) 
        ? prev.filter(id => id !== filterId)
        : [...prev, filterId]
    );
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
            Carte interactive
          </h2>
          <p className="text-gray-600 text-lg">
            Trouvez clubs, événements et lieux sportifs autour de vous
          </p>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col lg:flex-row">
            {/* Sidebar */}
            <div className="lg:w-1/4 p-6 bg-gray-50 border-r border-gray-200">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <FaFilter className="mr-2" /> Filtres
                </h3>
                
                <div>
                  <h4 className="text-sm text-gray-500 mb-2">Affichage</h4>
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {['tous', 'clubs', 'lieux'].map((view) => (
                      <button
                        key={view}
                        onClick={() => setMapView(view)}
                        className={`py-2 px-3 rounded-md text-sm font-medium transition-all ${
                          mapView === view 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {view === 'tous' ? 'Tous' : view === 'clubs' ? 'Clubs' : 'Lieux'}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm text-gray-500 mb-2">Sports</h4>
                  <div className="space-y-2">
                    {filters.map((filter) => (
                      <button
                        key={filter.id}
                        onClick={() => toggleFilter(filter.id)}
                        className={`flex items-center w-full py-2 px-3 rounded-md text-sm font-medium transition-all ${
                          activeFilters.includes(filter.id) 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <span className="mr-2">{filter.icon}</span>
                        {filter.name}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center w-full py-2 px-4 bg-[#007BFF] text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    <FaMapMarkedAlt className="mr-2" />
                    Ma position
                  </motion.button>
                </div>
              </div>
              
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Résultats</h3>
                <p className="text-sm text-gray-500">
                  {clubs.length + lieuxSportifs.length} lieux trouvés autour de vous
                </p>
              </div>
            </div>
            
            {/* Map */}
            <div className="lg:w-3/4 h-[500px] lg:h-[600px]">
              <MapContainer 
                center={[mapCenter[0], mapCenter[1]]} 
                zoom={9} 
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {(mapView === 'tous' || mapView === 'clubs') && clubs.map((club) => (
                  <Marker 
                    key={club.id} 
                    position={[club.latitude, club.longitude]}
                    icon={clubIcon}
                  >
                    <Popup>
                      <div className="p-1">
                        <h3 className="font-bold text-lg">{club.nom}</h3>
                        <p className="text-sm text-gray-600">{club.sport}</p>
                        <p className="text-xs mt-1">{club.adresse}, {club.ville}</p>
                        <div className="mt-2">
                          <a 
                            href="#" 
                            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Voir détails
                          </a>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}
                
                {(mapView === 'tous' || mapView === 'lieux') && lieuxSportifs.map((lieu) => (
                  <Marker 
                    key={lieu.id} 
                    position={[lieu.latitude, lieu.longitude]}
                    icon={lieuIcon}
                  >
                    <Popup>
                      <div className="p-1">
                        <h3 className="font-bold text-lg">{lieu.nom}</h3>
                        <p className="text-sm text-gray-600">{lieu.type}</p>
                        <p className="text-xs mt-1">{lieu.adresse}, {lieu.ville}</p>
                        <div className="mt-2">
                          <a 
                            href="#" 
                            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Voir détails
                          </a>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CarteInteractive;
