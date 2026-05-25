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

export const INITIAL_USERS: User[] = [
  {
    id: 'user-coach',
    email: 'coach@coachingforlegacy.com',
    prenom: 'Alexandre',
    nom: 'de Montesquieu',
    role: 'admin',
    statut: 'actif',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2025-01-01',
    derniereConnexion: '2026-05-23T22:30:00Z',
  },
  {
    id: 'user-sophie',
    email: 'sophie.lefevre@legacy-group.com',
    prenom: 'Sophie',
    nom: 'Lefevre',
    telephone: '+33 6 12 34 56 78',
    pays: 'France',
    profession: 'Directrice Holding Familiale',
    role: 'membre',
    statut: 'actif',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2026-01-15',
    derniereConnexion: '2026-05-23T20:15:00Z',
  },
  {
    id: 'user-marc',
    email: 'marc.valois@heritage-cap.ch',
    prenom: 'Marc',
    nom: 'Valois',
    telephone: '+41 22 900 88 77',
    pays: 'Suisse',
    profession: 'Founding Partner Private Equity',
    role: 'membre',
    statut: 'actif',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2026-02-10',
    derniereConnexion: '2026-05-22T14:40:00Z',
  },
  {
    id: 'user-elena',
    email: 'e.petrova@imperial.co.uk',
    prenom: 'Elena',
    nom: 'Petrova',
    telephone: '+44 7700 900077',
    pays: 'Royaume-Uni',
    profession: 'Philanthrope & Collectionneuse d\'Art',
    role: 'membre',
    statut: 'actif',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2026-03-01',
    derniereConnexion: '2026-05-23T11:05:00Z',
  },
  {
    id: 'user-inactif',
    email: 'pierre.gautier@innov-corp.fr',
    prenom: 'Pierre',
    nom: 'Gautier',
    telephone: '+33 6 99 88 77 66',
    pays: 'France',
    profession: 'Président du Directoire',
    role: 'membre',
    statut: 'inactif',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2025-11-20',
    derniereConnexion: '2026-05-12T09:00:00Z',
  }
];

export const INITIAL_ADHESIONS: AdhesionRequest[] = [
  {
    id: 'adh-1',
    prenomNom: 'Antoine de Beauvau',
    email: 'antoine@beauvau-family.office',
    telephone: '+33 6 40 50 60 70',
    pays: 'France',
    profession: 'Managing Director, Beauvau Family Office',
    motivations: 'Je souhaite structurer la transition intergénérationnelle de notre patrimoine industriel familial et aligner la vision des héritiers avec notre charte de gouvernance.',
    objectifsDeclares: '1. Rédiger les bases de la charte de gouvernance familiale.\n2. Organiser le premier conseil de famille officiel d\'ici l\'automne.\n3. Aligner notre politique d\'investissement ESG avec les aspirations des juniors.',
    statut: 'en_attente',
    createdAt: '2026-05-21T09:12:00Z',
  },
  {
    id: 'adh-2',
    prenomNom: 'Clara Massis',
    email: 'clara@massis-law.be',
    telephone: '+32 475 22 33 44',
    pays: 'Belgique',
    profession: 'Avocate Associée, Cabinet Massis & Partners',
    motivations: 'Spécialisée en transmission d\'entreprises, je ressens le besoin d\'un recul stratégique individuel pour gérer la croissance de mon propre cabinet tout en planifiant ma propre relève d\'associés.',
    objectifsDeclares: '1. Identifier 2 talents internes capables d\'assumer des parts sociales majeures.\n2. Libérer 20% de mon temps opérationnel d\'ici 6 mois.',
    statut: 'en_attente',
    createdAt: '2026-05-22T15:30:00Z',
  }
];

export const INITIAL_PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    auteurId: 'user-coach',
    auteurNom: 'Alexandre de Montesquieu',
    titre: 'La Règle d\'Or de la Transmission Intergénérationnelle',
    contenu: `
      <p>Chers membres, la transmission d'un patrimoine ne réside pas dans sa dimension matérielle, mais dans la clarté de sa vision morale.</p>
      <p>Trop souvent, les structures de gouvernance échouent faute de communication informelle entre générations. Pour éviter ces écueils, appliquez ce premier principe : <strong>Définissez d'abord la Charte de Valeurs avant de formaliser les contrats de cession.</strong></p>
      <p>Voici l'exercice de la semaine pour vous inspirer dans vos reflexions stratégiques.</p>
    `,
    categorie: 'strategie',
    statut: 'publiee',
    datePublication: '2026-05-23T08:00:00Z',
    epingle: true,
    fichiersJoints: [
      { url: '#', nom: 'Gouvernance_Legacy_Framework.pdf', type: 'pdf' },
    ],
    reactions: {
      like: 12,
      merci: 8,
      inspirant: 14,
      userReaction: 'inspirant'
    }
  }
];
