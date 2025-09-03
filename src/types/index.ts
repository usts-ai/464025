export interface Club {
  id: string;
  nom: string;
  sport: string;
  adresse: string;
  ville: string;
  codePostal: string;
  region: string;
  description: string;
  telephone: string;
  email: string;
  siteWeb: string;
  image: string;
  latitude: number;
  longitude: number;
  horaires: string[];
  notation: number;
}

export interface Evenement {
  id: string;
  titre: string;
  description: string;
  date: string;
  lieu: string;
  sport: string;
  image: string;
  latitude: number;
  longitude: number;
  prix: number;
  organisateur: string;
}

export interface LieuSportif {
  id: string;
  nom: string;
  type: string;
  adresse: string;
  ville: string;
  codePostal: string;
  region: string;
  description: string;
  image: string;
  sports: string[];
  latitude: number;
  longitude: number;
  acces: string;
  gratuit: boolean;
}

export interface Partenaire {
  id: string;
  nom: string;
  logo: string;
  description: string;
  siteWeb: string;
}

export interface Statistique {
  label: string;
  valeur: number;
  pourcentage?: number;
  croissance?: number;
  couleur: string;
  icone?: string;
}

export type Sport = {
  id: string;
  nom: string;
  icone: string;
  couleur: string;
};
