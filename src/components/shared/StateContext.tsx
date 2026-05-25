import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AdhesionRequest, Publication, Message, Objectif, Accomplissement, BilanMensuel, AppNotification, Preuve } from '../../types';
import {
  INITIAL_USERS,
  INITIAL_ADHESIONS,
  INITIAL_PUBLICATIONS,
  INITIAL_OBJECTIFS,
  INITIAL_ACCOMPLISSEMENTS,
  INITIAL_MESSAGES,
  INITIAL_BILANS,
  INITIAL_NOTIFICATIONS
} from '../../mockData';

interface AppState {
  currentUser: User | null; // null represents unauthenticated Visitor
  currentSelectedMemberId: string; // which member is active or being viewed
  users: User[];
  adhesionRequests: AdhesionRequest[];
  publications: Publication[];
  messages: Message[];
  objectifs: Objectif[];
  accomplissements: Accomplissement[];
  bilans: BilanMensuel[];
  notifications: AppNotification[];
  
  // Actions
  viewAsVisitor: () => void;
  viewAsMember: (userId: string) => void;
  viewAsCoach: () => void;
  submitAdhesionRequest: (req: Omit<AdhesionRequest, 'id' | 'statut' | 'createdAt'>) => void;
  updateAdhesionRequest: (id: string, status: AdhesionRequest['statut'], noteInterne?: string) => void;
  createPublication: (pub: Omit<Publication, 'id' | 'auteurId' | 'auteurNom' | 'reactions'>) => void;
  duplicatePublication: (id: string) => void;
  toggleReaction: (pubId: string, type: 'like' | 'merci' | 'inspirant') => void;
  sendChatMessage: (content: string, type: Message['type'], fileName?: string, forcedSender?: string) => void;
  markChatMessageAsRead: (messageId: string) => void;
  createObjectif: (obj: Omit<Objectif, 'id' | 'statut' | 'createdAt'>) => void;
  updateObjectif: (id: string, updates: Partial<Objectif>) => void;
  createAccomplissement: (acc: Omit<Accomplissement, 'id' | 'valideParCoach' | 'preuves' | 'createdAt'>, files: { name: string; size: number; type: string }[]) => void;
  validateAccomplissement: (id: string, approved: boolean, feedback?: string) => void;
  submitBilanMembre: (mois: number, annee: number, noteEnergie: number, noteProgression: number, texte: string) => void;
  submitBilanCoach: (membreId: string, mois: number, annee: number, texte: string) => void;
  toggleUserStatut: (id: string) => void;
  markNotificationRead: (id: string) => void;
}

const AppStateContext = createContext<AppState | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(INITIAL_USERS[1]); // Default to Sophie to see Member space initially
  const [currentSelectedMemberId, setCurrentSelectedMemberId] = useState<string>('user-sophie');
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [adhesionRequests, setAdhesionRequests] = useState<AdhesionRequest[]>(INITIAL_ADHESIONS);
  const [publications, setPublications] = useState<Publication[]>(INITIAL_PUBLICATIONS);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [objectifs, setObjectifs] = useState<Objectif[]>(INITIAL_OBJECTIFS);
  const [accomplissements, setAccomplissements] = useState<Accomplissement[]>(INITIAL_ACCOMPLISSEMENTS);
  const [bilans, setBilans] = useState<BilanMensuel[]>(INITIAL_BILANS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  // Sync selected member id with current state
  useEffect(() => {
    if (currentUser && currentUser.role === 'membre') {
      setCurrentSelectedMemberId(currentUser.id);
    }
  }, [currentUser]);

  // Actions
  const viewAsVisitor = () => {
    setCurrentUser(null);
  };

  const viewAsMember = (userId: string) => {
    const existing = users.find(u => u.id === userId);
    if (existing) {
      setCurrentUser(existing);
      setCurrentSelectedMemberId(userId);
    }
  };

  const viewAsCoach = () => {
    const admin = users.find(u => u.role === 'admin');
    if (admin) {
      setCurrentUser(admin);
    }
  };

  const submitAdhesionRequest = (req: Omit<AdhesionRequest, 'id' | 'statut' | 'createdAt'>) => {
    const newId = `adh-${Date.now()}`;
    const newRequest: AdhesionRequest = {
      ...req,
      id: newId,
      statut: 'en_attente',
      createdAt: new Date().toISOString(),
    };

    setAdhesionRequests(prev => [newRequest, ...prev]);

    // Send notification to Coach
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      userId: 'user-coach',
      type: 'nouvelle_publication', // mapping
      titre: `Nouvelle demande d'adhésion`,
      corps: `${req.prenomNom} souhaite rejoindre le cercle.`,
      lien: 'adhesions',
      lu: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const updateAdhesionRequest = (id: string, status: AdhesionRequest['statut'], noteInterne?: string) => {
    setAdhesionRequests(prev => prev.map(req => {
      if (req.id === id) {
        const updated = {
          ...req,
          statut: status,
          noteInterne: noteInterne !== undefined ? noteInterne : req.noteInterne,
          dateDecision: new Date().toISOString()
        };

        // If approved, create a real active member user
        if (status === 'approuvee') {
          // split prenom and nom
          const parts = req.prenomNom.split(' ');
          const prenom = parts[0] || 'Nouveau';
          const nom = parts.slice(1).join(' ') || 'Membre';
          const newId = `user-${Date.now()}`;
          const newMember: User = {
            id: newId,
            email: req.email,
            prenom,
            nom,
            telephone: req.telephone,
            pays: req.pays,
            profession: req.profession,
            role: 'membre',
            statut: 'actif',
            dateAdhesion: new Date().toISOString().split('T')[0],
            avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?w=150&auto=format&fit=crop&q=80`,
          };

          // Link demand to new user
          updated.userId = newId;

          // Add user
          setUsers(pUsers => [...pUsers, newMember]);
          
          // Add default welcome message in private space
          setTimeout(() => {
            const welcomeMsg: Message = {
              id: `msg-welcome-${Date.now()}`,
              expediteurId: 'user-coach',
              destinataireId: newId,
              chambreMembreId: newId,
              contenu: `Félicitations ${prenom}, et bienvenue au sein de Crowmark Compliance Group. Cet espace est entièrement privé, sécurisé et partagé uniquement entre vous et nous (Mr PHILIPPE MUMBA PM5 et nos conseillers d'élite en RDC). C'est ici que s'écrira votre avenir de conformité et de gouvernance d'excellence. Commençons par définir vos premiers objectifs.`,
              type: 'texte',
              lu: false,
              createdAt: new Date().toISOString(),
            };
            setMessages(pMsg => [...pMsg, welcomeMsg]);
          }, 800);
        }

        return updated;
      }
      return req;
    }));
  };

  const createPublication = (pub: Omit<Publication, 'id' | 'auteurId' | 'auteurNom' | 'reactions'>) => {
    const newPub: Publication = {
      ...pub,
      id: `pub-${Date.now()}`,
      auteurId: 'user-coach',
      auteurNom: 'Mr PHILIPPE MUMBA PM5',
      reactions: { like: 0, merci: 0, inspirant: 0 }
    };
    setPublications(prev => [newPub, ...prev]);

    // Notify all members if published
    if (pub.statut === 'publiee') {
      users.forEach(u => {
        if (u.role === 'membre' && u.statut === 'actif') {
          const uNotif: AppNotification = {
            id: `notif-pub-${Date.now()}-${u.id}`,
            userId: u.id,
            type: 'nouvelle_publication',
            titre: `Nouvelle publication de Mr PHILIPPE MUMBA PM5`,
            corps: pub.titre,
            lien: 'feed',
            lu: false,
            createdAt: new Date().toISOString()
          };
          setNotifications(prevNotifs => [uNotif, ...prevNotifs]);
        }
      });
    }
  };

  const duplicatePublication = (id: string) => {
    const existing = publications.find(p => p.id === id);
    if (existing) {
      const duplicated: Publication = {
        ...existing,
        id: `pub-dup-${Date.now()}`,
        titre: `${existing.titre} (Copie)`,
        statut: 'brouillon',
        datePublication: new Date().toISOString(),
        reactions: { like: 0, merci: 0, inspirant: 0 }
      };
      setPublications(prev => [duplicated, ...prev]);
    }
  };

  const toggleReaction = (pubId: string, type: 'like' | 'merci' | 'inspirant') => {
    if (!currentUser) return;
    setPublications(prev => prev.map(pub => {
      if (pub.id === pubId) {
        const reactionsObj = { ...pub.reactions };
        const alreadyHasType = reactionsObj.userReaction === type;
        
        // Remove previous if any
        if (reactionsObj.userReaction) {
          reactionsObj[reactionsObj.userReaction] = Math.max(0, reactionsObj[reactionsObj.userReaction] - 1);
        }

        if (alreadyHasType) {
          // just toggled off
          reactionsObj.userReaction = undefined;
        } else {
          // add new selection
          reactionsObj[type] = (reactionsObj[type] || 0) + 1;
          reactionsObj.userReaction = type;
        }

        return {
          ...pub,
          reactions: reactionsObj
        };
      }
      return pub;
    }));
  };

  const sendChatMessage = (content: string, type: Message['type'], fileName?: string, forcedSender?: string) => {
    const activeId = forcedSender || (currentUser ? currentUser.id : 'anonymous');
    const isCoachActive = users.find(u => u.id === activeId)?.role === 'admin';
    
    // For a member, chat goes to Coach. For a coach, chat goes to currently selected member
    const expediteurId = activeId;
    const destinataireId = isCoachActive ? currentSelectedMemberId : 'user-coach';
    const chambreMembreId = isCoachActive ? currentSelectedMemberId : activeId;

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      expediteurId,
      destinataireId,
      chambreMembreId,
      contenu: type === 'fichier' || type === 'image' || type === 'audio' ? '' : content,
      type,
      fichierNom: fileName,
      fichierUrl: fileName ? '#' : undefined,
      lu: false,
      createdAt: new Date().toISOString()
    };

    setMessages(prev => [...prev, newMsg]);

    // Create app notification for the recipient
    if (destinataireId === 'user-coach') {
      const newNotif: AppNotification = {
        id: `notif-msg-${Date.now()}`,
        userId: 'user-coach',
        type: 'nouveau_message',
        titre: `Message de ${users.find(u => u.id === expediteurId)?.prenom || 'Membre'}`,
        corps: type === 'texte' ? content : `Action: Document joint.`,
        lien: 'chambre',
        lu: false,
        createdAt: new Date().toISOString()
      };
      setNotifications(prev => [newNotif, ...prev]);

      // Mock immediate simulated responses from the Coach to make the chat feel alive!
      setTimeout(() => {
        const coachResponses = [
          "Je prends bien note de votre situation. Nous aborderons ce point stratégique précisément lors de notre prochaine session privée.",
          "C'est une excellente réflexion. Avez-vous mesuré l'impact de cette décision sur le reste de vos actionnaires ?",
          "Remarquable. Je vous invite à formaliser cet aspect sous forme d'un objectif concret dans votre espace d'objectifs pour ce mois.",
          "Document bien reçu, Sophie. Je vais l'étudier ce soir de manière approfondie."
        ];
        const randomAnswer = coachResponses[Math.floor(Math.random() * coachResponses.length)];
        const replyMsg: Message = {
          id: `msg-reply-${Date.now()}`,
          expediteurId: 'user-coach',
          destinataireId: expediteurId,
          chambreMembreId: expediteurId,
          contenu: randomAnswer,
          type: 'texte',
          lu: false,
          createdAt: new Date().toISOString()
        };
        setMessages(p => [...p, replyMsg]);

        // Add user notification
        const uNotif: AppNotification = {
          id: `notif-reply-${Date.now()}`,
          userId: expediteurId,
          type: 'nouveau_message',
          titre: "Nouveau message d'Alexandre",
          corps: randomAnswer,
          lien: 'chambre',
          lu: false,
          createdAt: new Date().toISOString()
        };
        setNotifications(prev => [uNotif, ...prev]);
      }, 2000);
    } else {
      // Coach sent message to member, generate notification for that member
      const newNotif: AppNotification = {
        id: `notif-msg-${Date.now()}`,
        userId: destinataireId,
        type: 'nouveau_message',
        titre: `Message stratégique de votre Coach`,
        corps: type === 'texte' ? content : `Pièce jointe ajoutée.`,
        lien: 'chambre',
        lu: false,
        createdAt: new Date().toISOString()
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  const markChatMessageAsRead = (messageId: string) => {
    setMessages(prev => prev.map(m => m.id === messageId ? { ...m, lu: true, luAt: new Date().toISOString() } : m));
  };

  const createObjectif = (obj: Omit<Objectif, 'id' | 'statut' | 'createdAt'>) => {
    const newObj: Objectif = {
      ...obj,
      id: `obj-${Date.now()}`,
      statut: 'en_cours',
      createdAt: new Date().toISOString()
    };
    setObjectifs(prev => [newObj, ...prev]);

    // Send notification to Coach
    const mName = users.find(u => u.id === obj.membreId)?.prenom || 'Membre';
    const coachNotif: AppNotification = {
      id: `notif-obj-${Date.now()}`,
      userId: 'user-coach',
      type: 'nouveau_objectif',
      titre: `Nouvel objectif défini par ${mName}`,
      corps: obj.titre,
      lien: 'chambre',
      lu: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [coachNotif, ...prev]);
  };

  const updateObjectif = (id: string, updates: Partial<Objectif>) => {
    setObjectifs(prev => prev.map(obj => {
      if (obj.id === id) {
        const updated = { ...obj, ...updates };
        // If coach added a commentary, notify the member
        if (updates.commentaireCoach && currentUser?.role === 'admin') {
          const mNotif: AppNotification = {
            id: `notif-objcomm-${Date.now()}`,
            userId: obj.membreId,
            type: 'nouveau_message', // generic type
            titre: `Note de conseil d'Alexandre`,
            corps: `Une recommandation a été ajoutée sur l'objectif: "${obj.titre}"`,
            lien: 'chambre',
            lu: false,
            createdAt: new Date().toISOString()
          };
          setNotifications(prevNot => [mNotif, ...prevNot]);
        }
        return updated;
      }
      return obj;
    }));
  };

  const createAccomplissement = (acc: Omit<Accomplissement, 'id' | 'valideParCoach' | 'preuves' | 'createdAt'>, files: { name: string; size: number; type: string }[]) => {
    const newId = `acc-${Date.now()}`;
    const mappedPreuves: Preuve[] = files.map((file, idx) => ({
      id: `prv-${newId}-${idx}`,
      url: '#',
      nomOriginal: file.name,
      typeMime: file.type || 'application/octet-stream',
      tailleOctets: file.size
    }));

    const newAcc: Accomplissement = {
      ...acc,
      id: newId,
      valideParCoach: false,
      preuves: mappedPreuves,
      createdAt: new Date().toISOString()
    };

    setAccomplissements(prev => [newAcc, ...prev]);

    // Update the Linked Objectif state to 'accompli' automatically or notify
    if (acc.objectifId) {
      setObjectifs(prev => prev.map(o => o.id === acc.objectifId ? { ...o, statut: 'accompli' } : o));
    }

    // Send notification to Coach
    const mName = users.find(u => u.id === acc.membreId)?.prenom || 'Membre';
    const coachNotif: AppNotification = {
      id: `notif-acc-${Date.now()}`,
      userId: 'user-coach',
      type: 'nouvelle_publication', // mapping to alert
      titre: `Nouvel accomplissement soumis par ${mName}`,
      corps: acc.titre,
      lien: 'chambre',
      lu: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [coachNotif, ...prev]);
  };

  const validateAccomplissement = (id: string, approved: boolean, feedback?: string) => {
    setAccomplissements(prev => prev.map(acc => {
      if (acc.id === id) {
        const updated = {
          ...acc,
          valideParCoach: approved,
          valideAt: approved ? new Date().toISOString() : undefined,
          commentaireCoach: feedback || acc.commentaireCoach
        };

        // Notify member
        const mNotif: AppNotification = {
          id: `notif-accval-${Date.now()}`,
          userId: acc.membreId,
          type: 'accomplissement_valide',
          titre: approved ? `Accomplissement validé d'excellence !` : `Retour sur votre accomplissement`,
          corps: approved ? `« ${acc.titre} » a été validé avec succès par Alexandre.` : `Alexandre a laissé une observation sur « ${acc.titre} ».`,
          lien: 'chambre',
          lu: false,
          createdAt: new Date().toISOString()
        };
        setNotifications(prevNot => [mNotif, ...prevNot]);

        return updated;
      }
      return acc;
    }));
  };

  const submitBilanMembre = (mois: number, annee: number, noteEnergie: number, noteProgression: number, texte: string) => {
    if (!currentUser) return;
    const existingIdx = bilans.findIndex(b => b.membreId === currentUser.id && b.mois === mois && b.annee === annee);
    const fixes = objectifs.filter(o => o.membreId === currentUser.id && o.mois === mois && o.annee === annee).length;
    const accomplis = objectifs.filter(o => o.membreId === currentUser.id && o.mois === mois && o.annee === annee && o.statut === 'accompli').length;

    if (existingIdx >= 0) {
      setBilans(prev => prev.map((b, idx) => idx === existingIdx ? {
        ...b,
        noteEnergie,
        noteProgression,
        texteBilanMembre: texte,
        nbObjectifsFixes: fixes,
        nbObjectifsAccomplis: accomplis,
        updatedAt: new Date().toISOString()
      } : b));
    } else {
      const newBilan: BilanMensuel = {
        id: `bil-${Date.now()}`,
        membreId: currentUser.id,
        mois,
        annee,
        noteEnergie,
        noteProgression,
        texteBilanMembre: texte,
        nbObjectifsFixes: fixes,
        nbObjectifsAccomplis: accomplis,
        updatedAt: new Date().toISOString()
      };
      setBilans(prev => [newBilan, ...prev]);
    }

    // Notify Coach
    const coachNotif: AppNotification = {
      id: `notif-bil-${Date.now()}`,
      userId: 'user-coach',
      type: 'nouvelle_publication', // Alert
      titre: `Bilan mensuel soumis par ${currentUser.prenom}`,
      corps: `Auto-évaluation d'énergie: ${noteEnergie}/10`,
      lien: 'chambre',
      lu: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [coachNotif, ...prev]);
  };

  const submitBilanCoach = (membreId: string, mois: number, annee: number, texte: string) => {
    const existingIdx = bilans.findIndex(b => b.membreId === membreId && b.mois === mois && b.annee === annee);
    const fixes = objectifs.filter(o => o.membreId === membreId && o.mois === mois && o.annee === annee).length;
    const accomplis = objectifs.filter(o => o.membreId === membreId && o.mois === mois && o.annee === annee && o.statut === 'accompli').length;

    if (existingIdx >= 0) {
      setBilans(prev => prev.map((b, idx) => idx === existingIdx ? {
        ...b,
        texteBilanCoach: texte,
        updatedAt: new Date().toISOString()
      } : b));
    } else {
      const newBilan: BilanMensuel = {
        id: `bil-${Date.now()}`,
        membreId,
        mois,
        annee,
        texteBilanCoach: texte,
        nbObjectifsFixes: fixes,
        nbObjectifsAccomplis: accomplis,
        updatedAt: new Date().toISOString()
      };
      setBilans(prev => [newBilan, ...prev]);
    }

    // Notify member
    const mNotif: AppNotification = {
      id: `notif-bilcoach-${Date.now()}`,
      userId: membreId,
      type: 'accomplissement_valide',
      titre: `Bilan mensuel rédigé par Alexandre`,
      corps: `Consultez les orientations stratégiques de votre coach pour votre mois de mai.`,
      lien: 'chambre',
      lu: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prevNot => [mNotif, ...prevNot]);
  };

  const toggleUserStatut = (id: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const nextStatut: User['statut'] = u.statut === 'actif' ? 'suspendu' : 'actif';
        return { ...u, statut: nextStatut };
      }
      return u;
    }));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, lu: true } : n));
  };

  return (
    <AppStateContext.Provider value={{
      currentUser,
      currentSelectedMemberId,
      users,
      adhesionRequests,
      publications,
      messages,
      objectifs,
      accomplissements,
      bilans,
      notifications,
      
      viewAsVisitor,
      viewAsMember,
      viewAsCoach,
      submitAdhesionRequest,
      updateAdhesionRequest,
      createPublication,
      duplicatePublication,
      toggleReaction,
      sendChatMessage,
      markChatMessageAsRead,
      createObjectif,
      updateObjectif,
      createAccomplissement,
      validateAccomplissement,
      submitBilanMembre,
      submitBilanCoach,
      toggleUserStatut,
      markNotificationRead
    }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
}
