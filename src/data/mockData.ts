import { Club, Evenement, LieuSportif, Partenaire, Statistique, Sport } from '../types';

export const sports: Sport[] = [
  { id: '1', nom: 'Football', icone: 'football', couleur: '#4CAF50' },
  { id: '2', nom: 'Basketball', icone: 'basketball', couleur: '#FF6F00' },
  { id: '3', nom: 'Tennis', icone: 'tennis', couleur: '#00AEEF' },
  { id: '4', nom: 'Natation', icone: 'swimming', couleur: '#007BFF' },
  { id: '5', nom: 'Athlétisme', icone: 'running', couleur: '#E60023' },
  { id: '6', nom: 'Cyclisme', icone: 'cycling', couleur: '#7B1FA2' },
  { id: '7', nom: 'Yoga', icone: 'yoga', couleur: '#98FF98' },
  { id: '8', nom: 'Randonnée', icone: 'hiking', couleur: '#228B22' },
];

export const clubs: Club[] = [
  {
    id: '1',
    nom: 'Club de Football Montpellier',
    sport: 'Football',
    adresse: '123 Avenue des Sports',
    ville: 'Montpellier',
    codePostal: '34000',
    region: 'Occitanie',
    description: 'Un club de football accueillant pour tous les niveaux, des débutants aux plus expérimentés.',
    telephone: '04.67.XX.XX.XX',
    email: 'contact@footmontpellier.fr',
    siteWeb: 'www.footmontpellier.fr',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    latitude: 43.61,
    longitude: 3.87,
    horaires: ['Lun-Ven: 17h-22h', 'Sam-Dim: 9h-18h'],
    notation: 4.5
  },
  {
    id: '2',
    nom: 'Basket Toulouse',
    sport: 'Basketball',
    adresse: '45 Rue du Panier',
    ville: 'Toulouse',
    codePostal: '31000',
    region: 'Occitanie',
    description: 'Un club dynamique de basketball proposant des entraînements pour tous les âges.',
    telephone: '05.61.XX.XX.XX',
    email: 'info@baskettoulouse.fr',
    siteWeb: 'www.baskettoulouse.fr',
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    latitude: 43.60,
    longitude: 1.44,
    horaires: ['Lun-Ven: 18h-21h', 'Sam: 10h-17h'],
    notation: 4.2
  },
  {
    id: '3',
    nom: 'Tennis Club Nîmes',
    sport: 'Tennis',
    adresse: '78 Boulevard des Raquettes',
    ville: 'Nîmes',
    codePostal: '30000',
    region: 'Occitanie',
    description: 'Club de tennis proposant des cours individuels et collectifs dans un cadre verdoyant.',
    telephone: '04.66.XX.XX.XX',
    email: 'contact@tennisnimes.fr',
    siteWeb: 'www.tennisnimes.fr',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    latitude: 43.84,
    longitude: 4.36,
    horaires: ['Tous les jours: 8h-22h'],
    notation: 4.7
  },
  {
    id: '4',
    nom: 'Club Natation Perpignan',
    sport: 'Natation',
    adresse: '12 Allée de la Piscine',
    ville: 'Perpignan',
    codePostal: '66000',
    region: 'Occitanie',
    description: 'Club de natation proposant des entraînements adaptés à tous les niveaux.',
    telephone: '04.68.XX.XX.XX',
    email: 'contact@nataperpignan.fr',
    siteWeb: 'www.nataperpignan.fr',
    image: 'https://images.unsplash.com/photo-1600965962330-a0d2e27e3e14?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    latitude: 42.69,
    longitude: 2.89,
    horaires: ['Lun-Ven: 12h-21h', 'Sam: 9h-18h'],
    notation: 4.3
  },
];

export const evenements: Evenement[] = [
  {
    id: '1',
    titre: 'Tournoi de Football Inter-clubs',
    description: 'Grand tournoi régional rassemblant les meilleurs clubs de football d\'Occitanie.',
    date: '2025-10-15',
    lieu: 'Stade Municipal de Montpellier',
    sport: 'Football',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    latitude: 43.61,
    longitude: 3.87,
    prix: 5,
    organisateur: 'Ligue Occitanie de Football'
  },
  {
    id: '2',
    titre: 'Marathon de Toulouse',
    description: 'Course annuelle à travers les rues de Toulouse, ouverte aux coureurs de tous niveaux.',
    date: '2025-11-20',
    lieu: 'Centre-ville de Toulouse',
    sport: 'Athlétisme',
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    latitude: 43.60,
    longitude: 1.44,
    prix: 15,
    organisateur: 'Association Toulouse Course'
  },
  {
    id: '3',
    titre: 'Compétition Régionale de Natation',
    description: 'Compétition ouverte aux nageurs qualifiés des clubs de la région.',
    date: '2025-09-28',
    lieu: 'Piscine Olympique de Perpignan',
    sport: 'Natation',
    image: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    latitude: 42.69,
    longitude: 2.89,
    prix: 0,
    organisateur: 'Comité Régional de Natation'
  },
];

export const lieuxSportifs: LieuSportif[] = [
  {
    id: '1',
    nom: 'Parc des Sports',
    type: 'Parc public',
    adresse: '45 Avenue du Parc',
    ville: 'Montpellier',
    codePostal: '34000',
    region: 'Occitanie',
    description: 'Grand parc avec terrains de basket, football et zones de fitness en accès libre.',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    sports: ['Basketball', 'Football', 'Fitness'],
    latitude: 43.62,
    longitude: 3.86,
    acces: 'Libre',
    gratuit: true
  },
  {
    id: '2',
    nom: 'Complexe Sportif Toulouse Nord',
    type: 'Complexe sportif',
    adresse: '78 Rue des Sportifs',
    ville: 'Toulouse',
    codePostal: '31200',
    region: 'Occitanie',
    description: 'Complexe moderne proposant diverses installations sportives accessibles sur réservation.',
    image: 'https://images.unsplash.com/photo-1547913554-5fdb47e4e415?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    sports: ['Tennis', 'Basketball', 'Volleyball', 'Badminton'],
    latitude: 43.62,
    longitude: 1.43,
    acces: 'Sur réservation',
    gratuit: false
  },
  {
    id: '3',
    nom: 'Sentier de Randonnée des Cévennes',
    type: 'Sentier naturel',
    adresse: 'Parc National des Cévennes',
    ville: 'Florac',
    codePostal: '48400',
    region: 'Occitanie',
    description: 'Magnifique sentier de randonnée offrant des vues panoramiques sur les Cévennes.',
    image: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    sports: ['Randonnée', 'Trail'],
    latitude: 44.32,
    longitude: 3.59,
    acces: 'Libre',
    gratuit: true
  },
];

export const partenaires: Partenaire[] = [
  {
    id: '1',
    nom: 'Région Occitanie',
    logo: 'https://images.pexels.com/photos/327540/pexels-photo-327540.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Partenaire institutionnel soutenant le développement des activités sportives dans la région.',
    siteWeb: 'www.laregion.fr'
  },
  {
    id: '2',
    nom: 'Décathlon',
    logo: 'https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Équipementier sportif offrant du matériel pour tous les sports.',
    siteWeb: 'www.decathlon.fr'
  },
  {
    id: '3',
    nom: 'Sport Santé',
    logo: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Association promouvant les bienfaits du sport pour la santé.',
    siteWeb: 'www.sportsante.org'
  },
];

export const statistiques: Statistique[] = [
  {
    label: 'Clubs enregistrés',
    valeur: 247,
    croissance: 12,
    couleur: '#007BFF',
    icone: 'building'
  },
  {
    label: 'Événements à venir',
    valeur: 53,
    croissance: 8,
    couleur: '#FF6F00',
    icone: 'calendar'
  },
  {
    label: 'Lieux sportifs',
    valeur: 189,
    croissance: 5,
    couleur: '#4CAF50',
    icone: 'map-marker'
  },
  {
    label: 'Utilisateurs actifs',
    valeur: 5842,
    croissance: 23,
    couleur: '#E60023',
    icone: 'users'
  },
];

export const regions = [
  "Auvergne-Rhône-Alpes",
  "Bourgogne-Franche-Comté",
  "Bretagne",
  "Centre-Val de Loire",
  "Corse",
  "Grand Est",
  "Hauts-de-France",
  "Île-de-France",
  "Normandie",
  "Nouvelle-Aquitaine",
  "Occitanie",
  "Pays de la Loire",
  "Provence-Alpes-Côte d'Azur"
];

export const activitesRecentes = [
  {
    id: '1',
    type: 'club',
    action: 'Nouveau club ajouté',
    nom: 'Club d\'Escalade de Millau',
    date: '2025-09-01',
    ville: 'Millau'
  },
  {
    id: '2',
    type: 'evenement',
    action: 'Événement à venir',
    nom: 'Compétition de VTT des Cévennes',
    date: '2025-09-15',
    ville: 'Florac'
  },
  {
    id: '3',
    type: 'lieu',
    action: 'Nouveau lieu sportif',
    nom: 'Skatepark de Montpellier',
    date: '2025-08-28',
    ville: 'Montpellier'
  },
  {
    id: '4',
    type: 'club',
    action: 'Club mis à jour',
    nom: 'Rugby Club Toulousain',
    date: '2025-08-25',
    ville: 'Toulouse'
  },
];
