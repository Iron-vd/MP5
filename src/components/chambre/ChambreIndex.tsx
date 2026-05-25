import React, { useState } from 'react';
import { useAppState } from '../shared/StateContext';
import MessageThread from './MessageThread';
import ObjectifCard from './ObjectifCard';
import AccomplissementCard from './AccomplissementCard';
import BilanChart from './BilanChart';
import { MessageSquare, Target, Trophy, ClipboardCheck, Plus, Calendar, Star, Sparkles, Smile, Zap, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChambreIndexProps {
  onNotifyEmpty?: () => void;
  initialTab?: 'messages' | 'objectifs' | 'accomplissements' | 'bilan';
}

export default function ChambreIndex({ initialTab = 'messages' }: ChambreIndexProps) {
  const {
    currentUser,
    currentSelectedMemberId,
    users,
    messages,
    objectifs,
    accomplissements,
    bilans,
    sendChatMessage,
    createObjectif,
    createAccomplissement,
    submitBilanMembre
  } = useAppState();

  const [activeTab, setActiveTab] = useState<'messages' | 'objectifs' | 'accomplissements' | 'bilan'>(initialTab);
  
  // Forms states
  const [showObjForm, setShowObjForm] = useState(false);
  const [newObj, setNewObj] = useState({
    titre: '',
    description: '',
    priorite: 'moyenne' as 'haute' | 'moyenne' | 'basse',
    dateLimite: ''
  });

  const [showAccForm, setShowAccForm] = useState(false);
  const [newAcc, setNewAcc] = useState({
    titre: '',
    description: '',
    objectifId: '',
    dateRealisation: new Date().toISOString().split('T')[0]
  });
  const [proofFilesSim, setProofFilesSim] = useState<{ name: string; size: number; type: string }[]>([]);

  const [bilanForm, setBilanForm] = useState({
    noteEnergie: 7,
    noteProgression: 7,
    texte: ''
  });
  const [bilanStatus, setBilanStatus] = useState<string | null>(null);

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center space-y-4">
        <h3 className="font-serif text-2xl font-bold text-[#1B3A6B]">Espace Privé Verrouillé</h3>
        <p className="text-sm text-gray-500 max-w-md mx-auto">Veuillez utiliser le simulateur en haut à droite pour incarner un membre (ex: Sophie Lefevre) afin de visiter sa Chambre Personnelle.</p>
      </div>
    );
  }

  const isCoach = currentUser.role === 'admin';
  const activeMemberId = isCoach ? currentSelectedMemberId : currentUser.id;
  const activeUserCard = users.find(u => u.id === activeMemberId);

  // Filter threads for active member
  const memberMessages = messages.filter(m => m.chambreMembreId === activeMemberId);
  const memberObjectifs = objectifs.filter(o => o.membreId === activeMemberId);
  const memberAccomplissements = accomplissements.filter(a => a.membreId === activeMemberId);
  const currentBilan = bilans.find(b => b.membreId === activeMemberId && b.mois === 5 && b.annee === 2026);

  const handleSendMessage = (text: string, type: any, fName?: string) => {
    sendChatMessage(text, type, fName, currentUser.id);
  };

  const handleCreateObjectif = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newObj.titre.trim()) return;

    createObjectif({
      membreId: activeMemberId,
      titre: newObj.titre,
      description: newObj.description,
      priorite: newObj.priorite,
      dateLimite: newObj.dateLimite || undefined,
      mois: 5,
      annee: 2026
    });

    setNewObj({ titre: '', description: '', priorite: 'moyenne', dateLimite: '' });
    setShowObjForm(false);
  };

  const handleCreateAccomplissement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAcc.titre.trim()) return;

    createAccomplissement({
      membreId: activeMemberId,
      titre: newAcc.titre,
      description: newAcc.description,
      objectifId: newAcc.objectifId || undefined,
      dateRealisation: newAcc.dateRealisation
    }, proofFilesSim);

    setNewAcc({ titre: '', description: '', objectifId: '', dateRealisation: new Date().toISOString().split('T')[0] });
    setProofFilesSim([]);
    setShowAccForm(false);
  };

  const handleBilanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitBilanMembre(5, 2026, bilanForm.noteEnergie, bilanForm.noteProgression, bilanForm.texte);
    setBilanStatus("Votre auto-évaluation d'énergie et d'autonomie stratégique a été transmise au cabinet de Mr PHILIPPE MUMBA PM5.");
    setTimeout(() => setBilanStatus(null), 5000);
  };

  const addSimulatedProof = () => {
    const fileOptions = [
      { name: 'Conseil_Synthese_Pacte.pdf', size: 1450000, type: 'application/pdf' },
      { name: 'Charte_Gouvernance_Signee.pdf', size: 2890000, type: 'application/pdf' },
      { name: 'Screenshot_Gouvernance_Accord.png', size: 540000, type: 'image/png' }
    ];
    const picked = fileOptions[Math.floor(Math.random() * fileOptions.length)];
    setProofFilesSim(p => [...p, picked]);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Profile summary card banner or Admin view alert */}
      <div className="rounded-lg bg-gradient-to-r from-[#1B3A6B] to-[#12284C] text-white p-6 sm:p-8 shadow-md border-b-2 border-[#C9A84C] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.1),transparent_40%)]"></div>
        
        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={activeUserCard?.avatarUrl}
              alt={activeUserCard?.prenom}
              className="h-16 w-16 rounded-full object-cover border-2 border-[#C9A84C]"
            />
            <div className="space-y-1">
              <span className="text-[10px] tracking-widest text-[#C9A84C] uppercase font-bold">
                {isCoach ? "AUDIT CONFIDENTIEL DU CABINET" : "CHAMBRE PERSONNELLE AUTONOME"}
              </span>
              <h2 className="font-serif text-xl font-bold sm:text-2xl text-white">
                Cercle de {activeUserCard?.prenom} {activeUserCard?.nom}
              </h2>
              <p className="text-xs text-gray-300 font-light max-w-md">
                {activeUserCard?.profession} • Membre depuis {activeUserCard ? new Date(activeUserCard.dateAdhesion).toLocaleDateString([], { month: 'long', year: 'numeric' }) : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end text-right border-t border-white/5 sm:border-0 pt-4 sm:pt-0">
            <span className="text-[9px] uppercase tracking-widest text-gray-400">Statut de Sécurité</span>
            <div className="flex items-center space-x-1.5 mt-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-mono font-bold tracking-wide">SECURED & CRYPTED CONNECTION</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-[#F3EFE9] overflow-x-auto space-x-1 text-xs sm:text-sm">
        <button
          onClick={() => setActiveTab('messages')}
          className={`flex items-center space-x-2 px-5 py-4 font-medium transition whitespace-nowrap border-b-2 ${
            activeTab === 'messages' ? 'border-[#C9A84C] text-[#1B3A6B] font-bold' : 'border-transparent text-gray-500 hover:text-gray-950'
          }`}
        >
          <MessageSquare className="h-4 w-4" />
          <span>Messages Confidentiels</span>
        </button>
        <button
          onClick={() => setActiveTab('objectifs')}
          className={`flex items-center space-x-2 px-5 py-4 font-medium transition whitespace-nowrap border-b-2 ${
            activeTab === 'objectifs' ? 'border-[#C9A84C] text-[#1B3A6B] font-bold' : 'border-transparent text-gray-500 hover:text-gray-950'
          }`}
        >
          <Target className="h-4 w-4" />
          <span>Mes Objectifs ({memberObjectifs.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('accomplissements')}
          className={`flex items-center space-x-2 px-5 py-4 font-medium transition whitespace-nowrap border-b-2 ${
            activeTab === 'accomplissements' ? 'border-[#C9A84C] text-[#1B3A6B] font-bold' : 'border-transparent text-gray-500 hover:text-gray-950'
          }`}
        >
          <Trophy className="h-4 w-4" />
          <span>Victoires & Preuves ({memberAccomplissements.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('bilan')}
          className={`flex items-center space-x-2 px-5 py-4 font-medium transition whitespace-nowrap border-b-2 ${
            activeTab === 'bilan' ? 'border-[#C9A84C] text-[#1B3A6B] font-bold' : 'border-transparent text-gray-500 hover:text-gray-950'
          }`}
        >
          <ClipboardCheck className="h-4 w-4" />
          <span>Mon Bilan d'Énergie & Progression</span>
        </button>
      </div>

      {/* Tab Panels content */}
      <div>
        <AnimatePresence mode="wait">
          
          {/* Messages Confidentiels */}
          {activeTab === 'messages' && (
            <motion.div
              key="panel-messages"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <MessageThread
                messages={memberMessages}
                onSendMessage={handleSendMessage}
                currentUser={currentUser}
                recipientName={isCoach ? `${activeUserCard?.prenom} ${activeUserCard?.nom}` : "Mr PHILIPPE MUMBA PM5"}
              />
            </motion.div>
          )}

          {/* Mes Objectifs */}
          {activeTab === 'objectifs' && (
            <motion.div
              key="panel-objectifs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <div className="space-y-0.5">
                  <h3 className="font-serif text-lg font-bold text-[#1B3A6B]">
                    Feuille de Route Mensuelle (Mai 2026)
                  </h3>
                  <p className="text-xs text-gray-400">Pour assurer votre transition patrimoniale et souveraineté.</p>
                </div>
                {!isCoach && (
                  <button
                    onClick={() => setShowObjForm(!showObjForm)}
                    className="flex items-center space-x-1 rounded bg-[#1B3A6B] text-white px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-[#12284C] transition"
                  >
                    <Plus className="h-4 w-4 text-[#C9A84C]" />
                    <span>Définir un objectif</span>
                  </button>
                )}
              </div>

              {/* Define Objective Form collapsible */}
              {showObjForm && (
                <div className="rounded-lg border border-[#C9A84C]/35 bg-white p-6 shadow-sm">
                  <h4 className="font-serif text-sm font-semibold text-[#1B3A6B] mb-4">
                    Formulaire de Définition d'Objectif Stratégique
                  </h4>
                  <form onSubmit={handleCreateObjectif} className="space-y-4">
                    <div>
                      <label htmlFor="obj-titre" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Titre de l'Objectif</label>
                      <input
                        id="obj-titre"
                        type="text"
                        value={newObj.titre}
                        onChange={(e) => setNewObj(prev => ({ ...prev, titre: e.target.value }))}
                        className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs focus:border-[#C9A84C]"
                        placeholder="Rédiger le projet familial, valider le pacte..."
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="obj-desc" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Description Détaillée</label>
                      <textarea
                        id="obj-desc"
                        value={newObj.description}
                        onChange={(e) => setNewObj(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                        className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs focus:border-[#C9A84C]"
                        placeholder="Quels sont les enjeux ? Quelle sera l'importance sur le long terme de votre lignée ?"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="obj-pri" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Niveau de Priorité</label>
                        <select
                          id="obj-pri"
                          value={newObj.priorite}
                          onChange={(e) => setNewObj(prev => ({ ...prev, priorite: e.target.value as any }))}
                          className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                        >
                          <option value="haute">Haute d'urgence</option>
                          <option value="moyenne">Moyenne</option>
                          <option value="basse">Basse</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="obj-lim" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Échéance Suggérée (Optionnelle)</label>
                        <input
                          id="obj-lim"
                          type="date"
                          value={newObj.dateLimite}
                          onChange={(e) => setNewObj(prev => ({ ...prev, dateLimite: e.target.value }))}
                          className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end space-x-2 pt-2 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={() => setShowObjForm(false)}
                        className="rounded px-4 py-2 text-xs text-gray-500 hover:bg-gray-50"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        className="rounded bg-[#1B3A6B] text-white px-5 py-2 text-xs font-bold"
                      >
                        Enregistrer l'Objectif
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Objectif list render */}
              {memberObjectifs.length === 0 ? (
                <div className="rounded border border-dashed border-gray-200 p-12 text-center text-xs text-gray-400 italic">
                  Aucun objectif n'a encore été fixé pour ce mois historique. Définissez votre premier livrable.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {memberObjectifs.map(o => (
                    <ObjectifCard
                      key={o.id}
                      objectif={o}
                      onUpdateStatus={(id, nextStat) => {
                        // handled directly in store
                        useAppState().updateObjectif(id, { statut: nextStat });
                      }}
                      isCoachView={isCoach}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Mes Accomplissements */}
          {activeTab === 'accomplissements' && (
            <motion.div
              key="panel-accomplissements"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <div className="space-y-0.5">
                  <h3 className="font-serif text-lg font-bold text-[#1B3A6B]">
                    Galerie des Victoires & Homologations
                  </h3>
                  <p className="text-xs text-gray-400">Présentez les preuves de réussite de vos objectifs mensuels.</p>
                </div>
                {!isCoach && (
                  <button
                    onClick={() => setShowAccForm(!showAccForm)}
                    className="flex items-center space-x-1 rounded bg-[#1B3A6B] text-white px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-[#12284C] transition"
                  >
                    <Plus className="h-4 w-4 text-[#C9A84C]" />
                    <span>Déclarer une victoire</span>
                  </button>
                )}
              </div>

              {/* Declarer Accomplissement form */}
              {showAccForm && (
                <div className="rounded-lg border border-[#C9A84C]/35 bg-white p-6 shadow-sm">
                  <h4 className="font-serif text-sm font-semibold text-[#1B3A6B] mb-4">
                    Rapport Confidentiel de Victoire Stratégique
                  </h4>
                  <form onSubmit={handleCreateAccomplissement} className="space-y-4">
                    <div>
                      <label htmlFor="acc-tit" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Titre de la Victoire</label>
                      <input
                        id="acc-tit"
                        type="text"
                        value={newAcc.titre}
                        onChange={(e) => setNewAcc(prev => ({ ...prev, titre: e.target.value }))}
                        className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                        placeholder="Fiche de synthèse finalisée, pacte d'actionnaires signé..."
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="acc-desc" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Description éthique des résultats</label>
                      <textarea
                        id="acc-desc"
                        value={newAcc.description}
                        onChange={(e) => setNewAcc(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                        className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                        placeholder="Détaillez en quoi cette réalisation conforte la vision à long terme."
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">Associer à un objectif de route (Recommandé)</label>
                        <select
                          value={newAcc.objectifId}
                          onChange={(e) => setNewAcc(prev => ({ ...prev, objectifId: e.target.value }))}
                          className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                        >
                          <option value="">Sélectionner un objectif</option>
                          {memberObjectifs.filter(o => o.statut !== 'accompli').map(o => (
                            <option key={o.id} value={o.id}>{o.titre}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="acc-dat" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Date de Réalisation</label>
                        <input
                          id="acc-dat"
                          type="date"
                          value={newAcc.dateRealisation}
                          onChange={(e) => setNewAcc(prev => ({ ...prev, dateRealisation: e.target.value }))}
                          className="mt-1 block w-full rounded border px-3 py-2 text-xs"
                          required
                        />
                      </div>
                    </div>

                    {/* Preuves / Senders documents joint file list */}
                    <div className="border-t border-[#FAF8F5] pt-4">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">Pièces justificatives de confirmation (Chiffrées)</label>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={addSimulatedProof}
                          className="rounded border border-dashed border-[#C9A84C]/60 bg-[#FAF8F5] px-4 py-2 text-xs font-bold text-[#1B3A6B] hover:bg-[#F3EFE9] transition inline-flex items-center space-x-1.5"
                        >
                          <Plus className="h-4 w-4 text-[#C9A84C]" />
                          <span>Simuler le téléversement d'un document</span>
                        </button>
                        
                        {proofFilesSim.map((file, idx) => (
                          <div key={idx} className="rounded border border-gray-200 bg-white px-3 py-1.5 text-[10px] font-mono flex items-center space-x-2">
                            <span>{file.name}</span>
                            <span className="text-gray-400">({(file.size / 1024).toFixed(0)} Ko)</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2 pt-4 border-t border-gray-50">
                      <button
                        type="button"
                        onClick={() => { setShowAccForm(false); setProofFilesSim([]); }}
                        className="rounded px-4 py-2 text-xs text-gray-500 hover:bg-gray-50"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        className="rounded bg-[#C9A84C] px-5 py-2 text-xs font-bold text-[#1B3A6B]"
                      >
                        Déposer au Cabinet pour Audit
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Accomplissements gallery list */}
              {memberAccomplissements.length === 0 ? (
                <div className="rounded border border-dashed border-gray-200 p-12 text-center text-xs text-gray-400 italic">
                  Aucun accomplissement homologué n'est disponible. Déposez vos premières preuves d'excellence ci-dessus !
                </div>
              ) : (
                <div className="space-y-6">
                  {memberAccomplissements.map(acc => (
                    <AccomplissementCard
                      key={acc.id}
                      accomplissement={acc}
                      isCoachView={isCoach}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Mon Bilan d'Énergie & Progression */}
          {activeTab === 'bilan' && (
            <motion.div
              key="panel-bilan"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="space-y-8"
            >
              <div className="space-y-0.5">
                <h3 className="font-serif text-lg font-bold text-[#1B3A6B]">
                  Tableau de Suivi & Vitalité Humaine
                </h3>
                <p className="text-xs text-gray-400">Calculateur d'énergie vitale, score stratégique et synthèse de long terme.</p>
              </div>

              {/* Show SVG charts */}
              <BilanChart
                noteEnergie={currentBilan?.noteEnergie || 7}
                noteProgression={currentBilan?.noteProgression || 7}
                objectifsFixesCount={memberObjectifs.length}
                objectifsAccomplisCount={memberObjectifs.filter(o => o.statut === 'accompli').length}
              />

              {/* Interactive self-evaluation slider questionnaire forms */}
              {!isCoach && (
                <div className="rounded-lg border border-[#F3EFE9] bg-white p-6 shadow-sm">
                  <h4 className="font-serif text-sm font-semibold text-[#1B3A6B] mb-5 pb-2 border-b border-[#FAF8F5]">
                    Note d'auto-évaluation mensuelle Confidentialle (Mai 2026)
                  </h4>
                  <form onSubmit={handleBilanSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Energy range slider */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center space-x-1">
                            <Zap className="h-4 w-4 text-[#C9A84C]" />
                            <span>Niveau d'Énergie Vital</span>
                          </label>
                          <span className="font-serif font-bold text-[#C9A84C] text-sm">{bilanForm.noteEnergie}/10</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={bilanForm.noteEnergie}
                          onChange={(e) => setBilanForm(p => ({ ...p, noteEnergie: parseInt(e.target.value) }))}
                          className="w-full accent-[#C9A84C] h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="block text-[10px] text-gray-400 italic">Évaluez votre forme intellectuelle et résilience opérationnelle globale.</span>
                      </div>

                      {/* Progression range slider */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center space-x-1">
                            <Smile className="h-4 w-4 text-[#1B3A6B]" />
                            <span>Progression d'Autonomie Stratégique</span>
                          </label>
                          <span className="font-serif font-bold text-[#1B3A6B] text-sm">{bilanForm.noteProgression}/10</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={bilanForm.noteProgression}
                          onChange={(e) => setBilanForm(p => ({ ...p, noteProgression: parseInt(e.target.value) }))}
                          className="w-full accent-[#1B3A6B] h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="block text-[10px] text-gray-400 italic">Prenez du recul sur l'avancement de votre plan de transmission.</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Bilan Libre & Sentiment Intellectuel</label>
                      <textarea
                        value={bilanForm.texte}
                        onChange={(e) => setBilanForm(p => ({ ...p, texte: e.target.value }))}
                        rows={3}
                        className="w-full rounded border border-[#F3EFE9] p-3 text-xs focus:border-[#C9A84C]"
                        placeholder="Rapportez vos exploits, vos doutes, ou les blocages ressentis au sein de votre écosystème familial ou professionnel..."
                        required
                      />
                    </div>

                    {bilanStatus && (
                      <div className="rounded bg-emerald-50 border border-emerald-100 p-3.5 text-xs text-emerald-800">
                        {bilanStatus}
                      </div>
                    )}

                    <div className="flex justify-end pt-2 border-t border-gray-50">
                      <button
                        type="submit"
                        className="rounded bg-[#1B3A6B] text-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#12284C] transition"
                      >
                        Soumettre mon auto-évaluation
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Render dynamic monthly Coach Synthesis */}
              <div className="rounded-lg border border-[#C9A84C]/25 bg-gradient-to-br from-[#1B3A6B]/5 to-transparent p-6 space-y-4">
                <div className="flex items-center space-x-2 border-b border-[#FAF8F5] pb-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-[#C9A84C] text-[#1B3A6B]">
                    <Award className="h-5 w-5 text-[#1B3A6B]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-[#1B3A6B]">
                      Synthèse Globale de Lignée de Mr PHILIPPE MUMBA PM5
                    </h4>
                    <p className="text-[10px] text-gray-400 font-mono">FRONTLINE AUDIT • MAI 2026</p>
                  </div>
                </div>

                {currentBilan?.texteBilanCoach ? (
                  <p className="text-xs font-serif text-gray-700 leading-relaxed italic whitespace-pre-line">
                    " {currentBilan.texteBilanCoach} "
                  </p>
                ) : (
                  <p className="text-xs font-serif text-gray-500 italic max-w-md font-light">
                    Mr PHILIPPE MUMBA PM5 n'a pas encore rédigé sa synthèse d'orientation pour ce mois de mai. Cela sera planifié après la validation de l'ensemble de vos accomplissements et objectifs.
                  </p>
                )}
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
