export interface User {
  id: string;
  email: string;
  prenom: string;
  nom: string;
  telephone?: string;
  pays?: string;
  profession?: string;
  role: 'membre' | 'admin';
  statut: 'actif' | 'suspendu' | 'inactif';
  avatarUrl?: string;
  dateAdhesion: string;
  derniereConnexion?: string;
}

export interface AdhesionRequest {
  id: string;
  prenomNom: string;
  email: string;
  telephone?: string;
  pays?: string;
  profession?: string;
  motivations: string;
  objectifsDeclares: string;
  statut: 'en_attente' | 'approuvee' | 'rejetee' | 'en_attente_info';
  noteInterne?: string;
  dateDecision?: string;
  userId?: string;
  createdAt: string;
}

export type PublicationCategory = 'inspiration' | 'strategie' | 'exercice' | 'ressource' | 'annonce';

export interface Publication {
  id: string;
  auteurId: string;
  auteurNom: string;
  titre: string;
  contenu: string; // HTML standard
  categorie: PublicationCategory;
  statut: 'brouillon' | 'planifie' | 'publiee';
  datePublication: string;
  epingle: boolean;
  fichiersJoints: { url: string; nom: string; type: string }[];
  reactions: {
    like: number;
    merci: number;
    inspirant: number;
    userReaction?: 'like' | 'merci' | 'inspirant';
  };
}

export interface Message {
  id: string;
  expediteurId: string;
  destinataireId: string;
  chambreMembreId: string;
  contenu: string;
  type: 'texte' | 'fichier' | 'audio' | 'image';
  fichierUrl?: string;
  fichierNom?: string;
  lu: boolean;
  luAt?: string;
  createdAt: string;
}

export interface Objectif {
  id: string;
  membreId: string;
  titre: string;
  description?: string;
  mois: number; // 1-12
  annee: number;
  priorite: 'haute' | 'moyenne' | 'basse';
  statut: 'en_cours' | 'accompli' | 'reporte' | 'abandonne';
  dateLimite?: string;
  commentaireCoach?: string;
  createdAt: string;
}

export interface Preuve {
  id: string;
  url: string;
  nomOriginal: string;
  typeMime: string;
  tailleOctets: number;
}

export interface Accomplissement {
  id: string;
  membreId: string;
  objectifId?: string; // optionnel
  titre: string;
  description?: string;
  dateRealisation: string;
  valideParCoach: boolean;
  valideAt?: string;
  commentaireCoach?: string;
  preuves: Preuve[];
  createdAt: string;
}

export interface BilanMensuel {
  id: string;
  membreId: string;
  mois: number;
  annee: number;
  noteEnergie?: number; // 1-10
  noteProgression?: number; // 1-10
  texteBilanMembre?: string;
  texteBilanCoach?: string;
  nbObjectifsFixes: number;
  nbObjectifsAccomplis: number;
  updatedAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  type: 'nouvelle_publication' | 'nouveau_message' | 'accomplissement_valide' | 'nouveau_objectif' | 'alerte_inactivite';
  titre: string;
  corps?: string;
  lien?: string;
  lu: boolean;
  createdAt: string;
}
