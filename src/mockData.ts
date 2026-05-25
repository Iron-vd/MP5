import { User, AdhesionRequest, Publication, Message, Objectif, Accomplissement, BilanMensuel, AppNotification } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'user-coach',
    email: 'pm5.consultingforlegacy@gmail.com',
    prenom: 'Mr PHILIPPE',
    nom: 'MUMBA PM5',
    role: 'admin',
    statut: 'actif',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2025-01-01',
    derniereConnexion: '2026-05-23T22:30:00Z',
  },
  {
    id: 'user-sophie',
    email: 'sophie.kabasele@kabasele-holding.cd',
    prenom: 'Sophie',
    nom: 'Kabasele',
    telephone: '+243 810 852 787',
    pays: 'Kinshasa, RDC',
    profession: 'Directrice Gérante de Holding Familiale Kabasele',
    role: 'membre',
    statut: 'actif',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2026-01-15',
    derniereConnexion: '2026-05-23T20:15:00Z',
  },
  {
    id: 'user-marc',
    email: 'marc.mwamba@katanga-capital.cd',
    prenom: 'Marc',
    nom: 'Mwamba',
    telephone: '+243 821 900 887',
    pays: 'Lubumbashi, RDC',
    profession: 'Founding Partner, Katanga Private Equity',
    role: 'membre',
    statut: 'actif',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2026-02-10',
    derniereConnexion: '2026-05-22T14:40:00Z',
  },
  {
    id: 'user-elena',
    email: 'elena.ngandu@kivu-fondation.org',
    prenom: 'Elena',
    nom: 'Ngandu',
    telephone: '+243 857 009 007',
    pays: 'Goma, RDC',
    profession: 'Philanthrope & Collectionneuse d\'Art Contemporain Africain',
    role: 'membre',
    statut: 'actif',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2026-03-01',
    derniereConnexion: '2026-05-23T11:05:00Z',
  },
  {
    id: 'user-inactif',
    email: 'pierre.mutombo@congo-holdings.cd',
    prenom: 'Pierre',
    nom: 'Mutombo',
    telephone: '+243 899 887 766',
    pays: 'Kisangani, RDC',
    profession: 'Président du Directoire, COGEL S.A.',
    role: 'membre',
    statut: 'inactif',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    dateAdhesion: '2025-11-20',
    derniereConnexion: '2026-05-12T09:00:00Z', // Inactif depuis > 10 jours
  }
];

export const INITIAL_ADHESIONS: AdhesionRequest[] = [
  {
    id: 'adh-1',
    prenomNom: 'Antoine Tshibangu',
    email: 'antoine@tshibangu-group.cd',
    telephone: '+243 814 050 607',
    pays: 'Kolwezi, RDC',
    profession: 'Managing Director, Tshibangu Family Office',
    motivations: 'Je souhaite structurer la transition intergénérationnelle de notre patrimoine industriel familial et aligner la vision des héritiers avec notre charte de gouvernance.',
    objectifsDeclares: '1. Rédiger les bases de la charte de gouvernance familiale.\n2. Organiser le premier conseil de famille officiel d\'ici l\'automne.\n3. Aligner notre politique d\'investissement ESG avec les aspirations des juniors.',
    statut: 'en_attente',
    createdAt: '2026-05-21T09:12:00Z',
  },
  {
    id: 'adh-2',
    prenomNom: 'Clara Mpiana',
    email: 'clara@mpiana-avocats.cd',
    telephone: '+243 815 223 344',
    pays: 'Matadi, RDC',
    profession: 'Avocate Associée, Cabinet Mpiana & Associés',
    motivations: 'Spécialisée en transmission d\'entreprises, je ressens le besoin d\'un recul stratégique individuel pour gérer la croissance de mon propre cabinet tout en planifiant ma propre relève d\'associés.',
    objectifsDeclares: '1. Identifier 2 talents internes capables d\'assumer des parts sociales majeures.\n2. Libérer 20% de mon temps opérationnel d\'ici 6 mois.',
    statut: 'en_attente',
    createdAt: '2026-05-22T15:30:00Z',
  },
  {
    id: 'adh-3',
    prenomNom: 'Charles-Dieudonné Ilunga',
    email: 'ilunga@plantations-ilunga.cd',
    telephone: '+243 815 561 122',
    pays: 'Mbandaka, RDC',
    profession: 'Propriétaire Agro-Industriel (Café & Énergies, Équateur)',
    motivations: 'Transmission de père en fils d\'un domaine classé historique.',
    objectifsDeclares: 'Assurer une reprise sans frictions avec l\'actuel gérant technique de la propriété.',
    statut: 'approuvee',
    dateDecision: '2026-05-15T14:00:00Z',
    userId: 'user-marc', // Simulation d'une demande déjà approuvée
    createdAt: '2026-05-10T08:15:00Z',
  },
  {
    id: 'adh-4',
    prenomNom: 'Thibault Kazadi',
    email: 'thibault@kazadi-capital.cd',
    telephone: '+243 816 223 344',
    pays: 'Bukavu, RDC',
    profession: 'Gestionnaire de Fortune Privée & Investissements RDC',
    motivations: 'Je cherche un mentorat direct de haut niveau à l\'abri des regards.',
    objectifsDeclares: 'Multiplier par 10 la taille de mes actifs sous gestion.',
    statut: 'en_attente_info',
    noteInterne: 'Candidat intéressant mais profil très focalisé sur le court terme financier. Besoin de clarifier sa vision de "Legacy".',
    createdAt: '2026-05-18T10:00:00Z',
  }
];

export const INITIAL_PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    auteurId: 'user-coach',
    auteurNom: 'Mr PHILIPPE MUMBA PM5',
    titre: 'La Règle d\'Or de la Transmission Intergénérationnelle',
    contenu: `
      <p>Chers membres, la transmission d'un patrimoine ne réside pas dans sa dimension matérielle, mais dans la clarté de sa vision morale et réglementaire.</p>
      <p>Trop souvent, les structures de gouvernance échouent faute de communication informelle entre générations et de conformité stricte. Pour éviter ces écueils, appliquez ce premier principe : <strong>Définissez d'abord la Charte de Valeurs avant de formaliser les contrats de cession.</strong></p>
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
  },
  {
    id: 'pub-2',
    auteurId: 'user-coach',
    auteurNom: 'Mr PHILIPPE MUMBA PM5',
    titre: 'Bilan personnel et énergie vitale des Leaders',
    contenu: `
      <p>Nous approchons de la fin du mois. N'oubliez pas de remplir votre auto-évaluation sur votre canal privé (La Chambre Personnelle).</p>
      <p>Comment évaluez-vous votre niveau d'énergie actuel ? Avez-vous réussi à sanctuariser du temps qualitatif pour vos proches et pour la vision long terme de votre organisation ? Ce bilan est crucial pour ajuster nos prochaines sessions de travail.</p>
    `,
    categorie: 'exercice',
    statut: 'publiee',
    datePublication: '2026-05-22T10:30:00Z',
    epingle: false,
    fichiersJoints: [],
    reactions: {
      like: 4,
      merci: 9,
      inspirant: 3,
    }
  },
  {
    id: 'pub-3',
    auteurId: 'user-coach',
    auteurNom: 'Mr PHILIPPE MUMBA PM5',
    titre: 'Note inspirante : La patience créatrice',
    contenu: `
      <p>Les grandes œuvres exigent du silence et du temps. Être un Legacy Builder, c'est savoir planter des chênes à l'ombre desquels on ne s'assiéra peut-être jamais.</p>
      <p>Profitez de ce week-end pour déconnecter des flux opérationnels instantanés.</p>
    `,
    categorie: 'inspiration',
    statut: 'publiee',
    datePublication: '2026-05-20T17:15:00Z',
    epingle: false,
    fichiersJoints: [],
    reactions: {
      like: 15,
      merci: 6,
      inspirant: 18,
    }
  },
  {
    id: 'pub-draft',
    auteurId: 'user-coach',
    auteurNom: 'Mr PHILIPPE MUMBA PM5',
    titre: 'Bilan Trimestriel: Préparation du Conseil de Juin',
    contenu: `
      <p>Ce brouillon est préparé pour le prochain séminaire confidentiel du cabinet.</p>
      <p>Nous aborderons la résilience patrimoniale face aux mutations géopolitiques complexes...</p>
    `,
    categorie: 'annonce',
    statut: 'brouillon',
    datePublication: '2026-06-01T09:00:00Z',
    epingle: false,
    fichiersJoints: [],
    reactions: {
      like: 0,
      merci: 0,
      inspirant: 0,
    }
  }
];

export const INITIAL_OBJECTIFS: Objectif[] = [
  // Objectifs de Sophie
  {
    id: 'obj-s1',
    membreId: 'user-sophie',
    titre: 'Rédiger le préambule de la charte familiale',
    description: 'Présenter la genèse et les valeurs cardinales héritées de la première génération de fondateurs.',
    mois: 5,
    annee: 2026,
    priorite: 'haute',
    statut: 'en_cours',
    dateLimite: '2026-05-28',
    commentaireCoach: 'Excellent point de départ. Concentrez-vous sur 3 piliers éthiques non négociables.',
    createdAt: '2026-05-02T10:00:00Z'
  },
  {
    id: 'obj-s2',
    membreId: 'user-sophie',
    titre: 'Entretien individuel de transmission avec chaque héritier',
    description: 'Rencontrer séparément Marc, Claire et Arthur pour comprendre leur niveau d\'engagement et de compétence.',
    mois: 5,
    annee: 2026,
    priorite: 'haute',
    statut: 'accompli',
    dateLimite: '2026-05-20',
    commentaireCoach: 'Trame d\'entretien parfaite. Les retours écrits que vous m\'avez partagés sont très clairs.',
    createdAt: '2026-05-02T10:15:00Z'
  },
  {
    id: 'obj-s3',
    membreId: 'user-sophie',
    titre: 'Sanctuariser 4 heures d\'analyse stratégique par semaine',
    description: 'Désactiver les alertes téléphoniques le jeudi matin de 8h à 12h pour piloter le plan de succession.',
    mois: 5,
    annee: 2026,
    priorite: 'moyenne',
    statut: 'en_cours',
    dateLimite: '2026-05-31',
    createdAt: '2026-05-02T10:30:00Z'
  },
  // Objectifs de Marc
  {
    id: 'obj-m1',
    membreId: 'user-marc',
    titre: 'Audit de gouvernance de la holding de private equity',
    description: 'Analyser l\'impact de l\'arrivée de nouveaux commanditaires sur les pactes d\'actionnaires historiques.',
    mois: 5,
    annee: 2026,
    priorite: 'haute',
    statut: 'en_cours',
    dateLimite: '2026-05-29',
    commentaireCoach: 'Prenez soin d\'isoler les clauses d\'agrément. Elles constituent votre principal outil de contrôle.',
    createdAt: '2026-05-04T09:00:00Z'
  }
];

export const INITIAL_ACCOMPLISSEMENTS: Accomplissement[] = [
  // Sophie
  {
    id: 'acc-1',
    membreId: 'user-sophie',
    objectifId: 'obj-s2',
    titre: 'Fiches de synthèse des entretiens héritiers rédigées',
    description: 'J\'ai mené à bien les 3 entretiens formels. Tout le monde a signé le compte-rendu d\'orientation générale. Un grand pas vers l\'alignement intergénérationnel.',
    dateRealisation: '2026-05-19',
    valideParCoach: true,
    valideAt: '2026-05-20T11:00:00Z',
    commentaireCoach: 'Un travail d\'orfèvre, Sophie. Votre approche bienveillante a permis de lever des résistances historiques.',
    preuves: [
      { id: 'prv-1', url: '#', nomOriginal: 'Synthese_Signee_Succession.pdf', typeMime: 'application/pdf', tailleOctets: 2450000 }
    ],
    createdAt: '2026-05-19T18:00:00Z'
  }
];

export const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    expediteurId: 'user-sophie',
    destinataireId: 'user-coach',
    chambreMembreId: 'user-sophie',
    contenu: 'Bonjour Mr Philippe, j\'ai terminé l\'ébauche de notre charte familiale. Est-il possible d\'avoir un rapide retour de votre part avant notre séance de mardi ?',
    type: 'texte',
    lu: true,
    createdAt: '2026-05-21T16:00:00Z'
  },
  {
    id: 'msg-2',
    expediteurId: 'user-coach',
    destinataireId: 'user-sophie',
    chambreMembreId: 'user-sophie',
    contenu: 'Bonjour Sophie, félicitations pour cette réactivité ! C\'est un jalon fondamental. Je lis cela ce soir et je vous envoie mes notes détaillées directement ici.',
    type: 'texte',
    lu: true,
    createdAt: '2026-05-21T16:45:00Z'
  },
  {
    id: 'msg-3',
    expediteurId: 'user-coach',
    destinataireId: 'user-sophie',
    chambreMembreId: 'user-sophie',
    contenu: 'Voici mes notes annotées sur votre document. En résumé : l\'article 4 sur le comité de règlement des conflits gagne en précision en prévoyant un conciliateur externe.',
    type: 'fichier',
    fichierUrl: '#',
    fichierNom: 'Notes_De_PM5_Compliance_Charte_Sophie.pdf',
    lu: true,
    createdAt: '2026-05-22T08:30:00Z'
  },
  {
    id: 'msg-4',
    expediteurId: 'user-sophie',
    destinataireId: 'user-coach',
    chambreMembreId: 'user-sophie',
    contenu: 'C\'est parfait ! L\'idée d\'un conciliateur externe résout l\'équation des tensions bilatérales entre les neveux.',
    type: 'texte',
    lu: false,
    createdAt: '2026-05-23T20:10:00Z'
  }
];

export const INITIAL_BILANS: BilanMensuel[] = [
  {
    id: 'bil-s1',
    membreId: 'user-sophie',
    mois: 5,
    annee: 2026,
    noteEnergie: 8,
    noteProgression: 7,
    texteBilanMembre: 'Un mois très dense mais constructif. L\'ouverture du dialogue avec mes enfants m\'a donné une grande sérénité intellectuelle.',
    texteBilanCoach: 'Sophie, vous franchissez des étapes que beaucoup n\'osent aborder qu\'en situation de crise. Conservez ce rythme mesuré et protégez vos plages horaires de déconnexion.',
    nbObjectifsFixes: 3,
    nbObjectifsAccomplis: 1,
    updatedAt: '2026-05-23T18:00:00Z'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'not-1',
    userId: 'user-coach',
    type: 'nouveau_message',
    titre: 'Nouveau message de Sophie Lefevre',
    corps: 'C\'est parfait ! L\'idée d\'un conciliateur externe résout...',
    lien: 'chambre',
    lu: false,
    createdAt: '2026-05-23T20:10:00Z'
  },
  {
    id: 'not-2',
    userId: 'user-coach',
    type: 'nouvelle_publication',
    titre: 'Votre publication est en ligne',
    corps: '« La Règle d’Or de la Transmission... » a été publiée avec succès.',
    lu: true,
    createdAt: '2026-05-23T08:00:00Z'
  }
];
