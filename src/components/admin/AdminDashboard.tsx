import React, { useState } from 'react';
import { useAppState } from '../shared/StateContext';
import { AdhesionRequest, User, PublicationCategory } from '../../types';
import { Shield, Users, Layers, Trophy, MailWarning, Check, X, Bookmark, Search, Edit2, ArrowRight, Ban, Award, Sparkles, MessageSquare, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminDashboardProps {
  onOpenChambre?: () => void;
  onOpenCalendar?: () => void;
  initialTab?: 'overview' | 'adhesions' | 'members' | 'quick-evaluation';
}

export default function AdminDashboard({ 
  onOpenChambre = () => { window.location.hash = '#chambre'; }, 
  onOpenCalendar = () => { window.location.hash = '#admin-calendar'; }, 
  initialTab = 'overview' 
}: AdminDashboardProps) {
  const {
    users,
    adhesionRequests,
    publications,
    accomplissements,
    messages,
    notifications,
    updateAdhesionRequest,
    toggleUserStatut,
    validateAccomplissement,
    submitBilanCoach
  } = useAppState();

  const [activeTab, setActiveTab] = useState<'overview' | 'adhesions' | 'members' | 'quick-evaluation'>(initialTab);
  
  // States for interactive admin tasks
  const [selectedAdh, setSelectedAdh] = useState<AdhesionRequest | null>(adhesionRequests[0] || null);
  const [adhNote, setAdhNote] = useState('');
  const [memberSearch, setMemberSearch] = useState('');

  const [selectedAccForValid, setSelectedAccForValid] = useState<any>(accomplissements.find(a => !a.valideParCoach) || null);
  const [accFeedback, setAccFeedback] = useState('');

  // Saisie Bilan coach states
  const [selectedMemForBilan, setSelectedMemForBilan] = useState(users.find(u => u.role === 'membre')?.id || '');
  const [coachBilanText, setCoachBilanText] = useState('');
  const [bilanSuccessMsg, setBilanSuccessMsg] = useState('');

  // Calculated metrics
  const activeMembersCount = users.filter(u => u.role === 'membre' && u.statut === 'actif').length;
  const pendingRequestsCount = adhesionRequests.filter(r => r.statut === 'en_attente').length;
  const pendingValCount = accomplissements.filter(a => !a.valideParCoach).length;
  const unreadCount = messages.filter(m => !m.lu && m.destinataireId === 'user-coach').length;

  // Alerts priority lists
  const inactiveMembers = users.filter(u => u.statut === 'inactf' || u.id === 'user-inactif');
  const pendingProofs = accomplissements.filter(a => !a.valideParCoach);

  const handleActionAdh = (id: string, action: 'approuvee' | 'rejetee' | 'en_attente_info') => {
    updateAdhesionRequest(id, action, adhNote || undefined);
    setAdhNote('');
    // Update local selected display representation
    const updated = adhesionRequests.find(r => r.id === id);
    if (updated) {
      setSelectedAdh({ ...updated, statut: action, noteInterne: adhNote || updated.noteInterne });
    }
    alert(`Action d'excellence exécutée : Statut mis à ${action}. Un email automatique d'avis a été transmis.`);
  };

  const handleAccValidation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAccForValid) return;
    validateAccomplissement(selectedAccForValid.id, true, accFeedback);
    setAccFeedback('');
    setSelectedAccForValid(null);
    alert("Félicitations. L'accomplissement d'or de ce membre a été certifié conforme avec succès.");
  };

  const handleBilanCoachSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMemForBilan || !coachBilanText.trim()) return;
    submitBilanCoach(selectedMemForBilan, 5, 2026, coachBilanText);
    setCoachBilanText('');
    setBilanSuccessMsg("Orientation mensuelle d'excellence communiquée avec succès dans sa Chambre.");
    setTimeout(() => setBilanSuccessMsg(''), 5000);
  };

  // Custom SVG stats for dashboard: member growth
  const growthStats = [
    { label: 'Jan', val: 12 },
    { label: 'Fév', val: 18 },
    { label: 'Mar', val: 24 },
    { label: 'Avr', val: 32 },
    { label: 'Mai', val: activeMembersCount + 4 }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Title block Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#F3EFE9] pb-6">
        <div>
          <span className="text-[10px] tracking-widest text-[#C9A84C] uppercase font-mono font-bold">
            Espace d'Ingénierie & Suivi de Cercle
          </span>
          <h2 className="font-serif text-2xl font-bold sm:text-3xl text-[#1B3A6B] tracking-tight">
            Console de Gouvernance du Coach
          </h2>
          <p className="text-xs text-gray-500 font-light leading-none mt-1">Gérez vos admissions, suivez vos membres actifs et éditez votre calendrier éditorial.</p>
        </div>

        {/* Calendar Trigger shortcut */}
        <button
          onClick={onOpenCalendar}
          className="rounded border border-[#C9A84C] bg-[#C9A84C]/5 px-4.5 py-2 text-xs font-serif font-semibold text-[#1B3A6B] hover:bg-[#C9A84C] hover:text-[#1B3A6B] transition-luxury"
        >
          Planification de contenu (Calendrier)
        </button>
      </div>

      {/* Admin tabs */}
      <div className="flex border-b border-[#F3EFE9] overflow-x-auto space-x-1 text-xs sm:text-sm">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-5 py-3 font-medium transition whitespace-nowrap border-b-2 ${
            activeTab === 'overview' ? 'border-[#C9A84C] text-[#1B3A6B] font-bold' : 'border-transparent text-gray-400'
          }`}
        >
          Vue d'ensemble
        </button>
        <button
          onClick={() => setActiveTab('adhesions')}
          className={`px-5 py-3 font-medium transition whitespace-nowrap border-b-2 ${
            activeTab === 'adhesions' ? 'border-[#C9A84C] text-[#1B3A6B] font-bold' : 'border-transparent text-gray-400'
          }`}
        >
          Instruction des Demandes d'Adhésion ({pendingRequestsCount})
        </button>
        <button
          onClick={() => setActiveTab('members')}
          className={`px-5 py-3 font-medium transition whitespace-nowrap border-b-2 ${
            activeTab === 'members' ? 'border-[#C9A84C] text-[#1B3A6B] font-bold' : 'border-transparent text-gray-400'
          }`}
        >
          Répertoire des Membres ({activeMembersCount})
        </button>
        <button
          onClick={() => setActiveTab('quick-evaluation')}
          className={`px-5 py-3 font-medium transition whitespace-nowrap border-b-2 ${
            activeTab === 'quick-evaluation' ? 'border-[#C9A84C] text-[#1B3A6B] font-bold' : 'border-transparent text-gray-400'
          }`}
        >
          Audits & Synthèses Mensuels ({pendingValCount})
        </button>
      </div>

      {/* Admin Content Area */}
      <div>
        <AnimatePresence mode="wait">
          
          {/* Overview Tab Content */}
          {activeTab === 'overview' && (
            <motion.div
              key="admin-tab-overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="space-y-8"
            >
              {/* Stat cards metric Widgets */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded border border-[#F3EFE9] bg-white p-5 flex items-center space-x-4">
                  <div className="rounded bg-sky-50 p-2.5 text-[#1B3A6B]">
                    <Users className="h-6 w-6 text-[#1B3A6B]" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-gray-400 font-bold">Membres Actifs</span>
                    <span className="font-serif text-lg font-bold text-[#1B3A6B]">{activeMembersCount} dirigeants</span>
                  </div>
                </div>

                <div className="rounded border border-[#F3EFE9] bg-white p-5 flex items-center space-x-4">
                  <div className="rounded bg-indigo-50 p-2.5 text-indigo-700">
                    <Layers className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-gray-400 font-bold">Demandes en Cours</span>
                    <span className="font-serif text-lg font-bold text-indigo-700">{pendingRequestsCount} candidats</span>
                  </div>
                </div>

                <div className="rounded border border-[#F3EFE9] bg-white p-5 flex items-center space-x-4">
                  <div className="rounded bg-amber-50 p-2.5 text-[#C9A84C]">
                    <Trophy className="h-6 w-6 text-[#C9A84C]" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-gray-400 font-bold">Preuves à auditer</span>
                    <span className="font-serif text-lg font-bold text-amber-700">{pendingValCount} soumissions</span>
                  </div>
                </div>

                <div className="rounded border border-[#F3EFE9] bg-white p-5 flex items-center space-x-4">
                  <div className="rounded bg-rose-50 p-2.5 text-rose-700">
                    <MailWarning className="h-6 w-6 text-rose-600" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase text-gray-400 font-bold">Messages Non Lus</span>
                    <span className="font-serif text-lg font-bold text-rose-700">{unreadCount} notes</span>
                  </div>
                </div>
              </div>

              {/* Priorities Alert + Visual SVG charts */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                
                {/* Priority Alert Box */}
                <div className="rounded-lg border border-[#F3EFE9] bg-white p-6 space-y-4">
                  <h3 className="font-serif text-sm font-semibold text-[#1B3A6B] uppercase tracking-wider border-b border-[#FAF8F5] pb-2">
                    Alertes de Secrétariat Prioritaires
                  </h3>
                  
                  <div className="space-y-3.5">
                    {/* Inactive Member alert */}
                    {inactiveMembers.map(m => (
                      <div key={m.id} className="rounded bg-amber-50/50 p-3.5 border border-amber-100 flex flex-col space-y-1">
                        <span className="text-[10px] uppercase font-bold text-amber-800 tracking-wide">Inactivité Majeure DETECTÉE (+7j)</span>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-gray-800">{m.prenom} {m.nom}</span>
                          <span className="text-[10px] text-gray-400 font-mono">Dernière: 12 Mai</span>
                        </div>
                        <p className="text-[10px] text-gray-500 font-light leading-tight">Ce membre n'a émis aucun objectif ou note de bilan ce mois de mai.</p>
                      </div>
                    ))}

                    {/* Pending proof validation alerts */}
                    {pendingProofs.map(p => (
                      <div key={p.id} className="rounded bg-indigo-50/50 p-3.5 border border-indigo-100 flex flex-col space-y-1">
                        <span className="text-[10px] uppercase font-bold text-indigo-700 tracking-wide">Audit de preuve requis</span>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-gray-800">{p.titre}</span>
                          <button
                            onClick={() => {
                              setSelectedAccForValid(p);
                              setActiveTab('quick-evaluation');
                            }}
                            className="text-[10px] font-bold text-indigo-700 underline"
                          >
                            Auditer
                          </button>
                        </div>
                      </div>
                    ))}

                    {pendingProofs.length === 0 && inactiveMembers.length === 0 && (
                      <div className="text-center py-8 text-xs text-gray-400 italic">
                        Aucune alerte déontologique majeure en attente.
                      </div>
                    )}
                  </div>
                </div>

                {/* SVG growth stats graph */}
                <div className="lg:col-span-2 rounded-lg border border-[#F3EFE9] bg-white p-6 flex flex-col justify-between space-y-4">
                  <h3 className="font-serif text-sm font-semibold text-[#1B3A6B] uppercase tracking-wider border-b border-[#FAF8F5] pb-2">
                    Croissance & Activité du Cercle Privé
                  </h3>

                  {/* Horizontal visual chart SVG bar representation */}
                  <div className="space-y-3">
                    {growthStats.map((st, idx) => (
                      <div key={idx} className="flex items-center text-xs">
                        <span className="w-12 font-bold text-gray-600 font-mono">{st.label}</span>
                        <div className="flex-1 bg-gray-50 h-5.5 rounded overflow-hidden shadow-inner flex items-center">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(st.val / 40) * 100}%` }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="bg-[#1B3A6B] h-full flex items-center px-2.5 justify-end"
                          >
                            <span className="font-mono text-[9px] font-bold text-white leading-none">{st.val}</span>
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-[11px] text-gray-400 italic">Nombre total cumulé de dirigeants de lignée validés au sein du cercle.</p>
                </div>

              </div>
            </motion.div>
          )}

          {/* Adhesion Requests instruction panel */}
          {activeTab === 'adhesions' && (
            <motion.div
              key="admin-tab-adhesions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-3"
            >
              {/* Left sidebar: list of requests filtered by status */}
              <div className="rounded-lg border border-[#F3EFE9] bg-white p-5 space-y-4">
                <h3 className="font-serif text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-2">
                  Dossiers de Candidature
                </h3>
                
                <div className="space-y-2">
                  {adhesionRequests.map(r => (
                    <button
                      key={r.id}
                      onClick={() => setSelectedAdh(r)}
                      className={`w-full rounded p-3 text-left text-xs transition duration-200 border ${
                        selectedAdh?.id === r.id
                          ? 'bg-[#1B3A6B]/5 border-[#C9A84C]/50 shadow-xs'
                          : 'hover:bg-gray-50 border-gray-100'
                      }`}
                    >
                      <div className="flex justify-between items-start font-bold text-gray-900">
                        <span>{r.prenomNom}</span>
                        <span className={`rounded-full px-2 py-0.5 text-[8px] font-bold uppercase ${
                          r.statut === 'en_attente' ? 'bg-amber-100 text-amber-800' :
                          r.statut === 'approuvee' ? 'bg-emerald-100 text-emerald-800' :
                          'bg-gray-100 text-gray-500'
                        }`}>
                          {r.statut.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1 font-sans truncate">{r.profession}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Center/Right detailed selected sheet */}
              <div className="lg:col-span-2 rounded-lg border border-[#FAF8F5] bg-white p-6 md:p-8 space-y-6">
                {selectedAdh ? (
                  <>
                    {/* Header sheet */}
                    <div className="border-b border-gray-100 pb-4 space-y-1">
                      <span className="text-[10px] uppercase font-mono font-bold text-[#C9A84C]">Fiche Candidat d'Excellence</span>
                      <h3 className="font-serif text-lg font-bold text-[#1B3A6B]">{selectedAdh.prenomNom}</h3>
                      <p className="text-xs text-gray-500">{selectedAdh.profession} ({selectedAdh.pays})</p>
                    </div>

                    {/* Meta contacts info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs p-4 bg-[#FAF8F5] rounded border border-gray-100 font-sans">
                      <div>
                        <span className="block text-[10px] text-gray-400 uppercase font-bold">Email Direct</span>
                        <span className="font-semibold text-gray-900">{selectedAdh.email}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-400 uppercase font-bold">Téléphone</span>
                        <span className="font-mono text-gray-900">{selectedAdh.telephone || 'Non spécifié'}</span>
                      </div>
                    </div>

                    {/* Free motivations text view */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">Dossier des Motivations Stratégiques</h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-serif bg-slate-50 border border-slate-100 p-4 rounded whitespace-pre-line italic">
                        "{selectedAdh.motivations}"
                      </p>
                    </div>

                    {/* Declared objectives view snippet */}
                    {selectedAdh.objectifsDeclares && (
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">Objectifs de haut calibre déclarés</h4>
                        <div className="text-xs text-gray-600 font-sans leading-relaxed whitespace-pre-line bg-gray-50 p-4 border border-gray-200 rounded">
                          {selectedAdh.objectifsDeclares}
                        </div>
                      </div>
                    )}

                    {/* Actions and Note forms for pending items */}
                    {selectedAdh.statut === 'en_attente' && (
                      <div className="border-t border-gray-100 pt-6 space-y-4">
                        <div className="space-y-1.5">
                          <label htmlFor="admin-adh-note" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Note interne privée du Coach Alexandre (Optionnelle)</label>
                          <textarea
                            id="admin-adh-note"
                            value={adhNote}
                            onChange={(e) => setAdhNote(e.target.value)}
                            rows={2}
                            placeholder="Ex: Candidat intéressant à valider. L'éthique familiale semble très solide."
                            className="w-full text-xs rounded border border-[#F3EFE9] px-3 py-2"
                          />
                        </div>

                        {/* Fast action triggers */}
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            onClick={() => handleActionAdh(selectedAdh.id, 'approuvee')}
                            className="rounded bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider inline-flex items-center space-x-1"
                          >
                            <Check className="h-4 w-4" />
                            <span>Approuver & Créer sa Chambre</span>
                          </button>
                          <button
                            onClick={() => handleActionAdh(selectedAdh.id, 'rejetee')}
                            className="rounded border border-red-300 hover:bg-red-50 text-red-700 px-5 py-2.5 text-xs font-bold uppercase tracking-wider inline-flex items-center space-x-1"
                          >
                            <X className="h-4 w-4" />
                            <span>Rejeter la demande</span>
                          </button>
                          <button
                            onClick={() => handleActionAdh(selectedAdh.id, 'en_attente_info')}
                            className="rounded border border-gray-300 hover:bg-gray-50 text-gray-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wider inline-flex items-center space-x-1"
                          >
                            <Bookmark className="h-4 w-4" />
                            <span>Mettre en attente d'infos</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-20 text-xs text-gray-400 italic">
                    Veuillez sélectionner un dossier de candidature sur la gauche pour l'instruire.
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Members List tab */}
          {activeTab === 'members' && (
            <motion.div
              key="admin-tab-members"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h3 className="font-serif text-lg font-bold text-[#1B3A6B]">Répertoire Historique des Dirigeants</h3>
                
                {/* Search input bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    onChange={(e) => setMemberSearch(e.target.value)}
                    value={memberSearch}
                    placeholder="Rechercher par nom, pays, profession..."
                    className="rounded border border-[#F3EFE9] pl-9 pr-4 py-2 text-xs focus:border-[#C9A84C]"
                  />
                </div>
              </div>

              {/* Grid table members list */}
              <div className="overflow-x-auto rounded-lg border border-gray-100 bg-white shadow-sm">
                <table className="w-full text-xs text-left text-gray-500">
                  <thead className="text-[10px] uppercase font-bold text-gray-400 bg-[#FAF8F5] border-b border-gray-100">
                    <tr>
                      <th className="px-6 py-4">Membre & Profession</th>
                      <th className="px-6 py-4">Pays d'Activité</th>
                      <th className="px-6 py-4">Adhésion</th>
                      <th className="px-6 py-4">Dernière Connexion</th>
                      <th className="px-6 py-4">Statut</th>
                      <th className="px-6 py-4 text-right">Actions de conseil</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-sans">
                    {users.filter(u => u.role === 'membre').filter(u => {
                      if (!memberSearch) return true;
                      const s = memberSearch.toLowerCase();
                      return `${u.prenom} ${u.nom}`.toLowerCase().includes(s) || u.profession?.toLowerCase().includes(s) || u.pays?.toLowerCase().includes(s);
                    }).map(m => (
                      <tr key={m.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 flex items-center space-x-3">
                          <img src={m.avatarUrl} alt={m.prenom} className="h-8 w-8 rounded-full object-cover" />
                          <div>
                            <span className="font-bold text-gray-900 block">{m.prenom} {m.nom}</span>
                            <span className="text-[10px] text-gray-400 block">{m.profession}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">{m.pays}</td>
                        <td className="px-6 py-4 font-mono">{m.dateAdhesion}</td>
                        <td className="px-6 py-4 text-gray-400 font-mono">
                          {m.derniereConnexion ? new Date(m.derniereConnexion).toLocaleDateString() : 'Inconnue'}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center space-x-1.5 rounded-full px-2.5 py-0.5 text-[10px] lg:text-xs font-semibold ${
                            m.statut === 'actif' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
                          }`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${m.statut === 'actif' ? 'bg-emerald-600 animate-pulse' : 'bg-red-500'}`}></span>
                            <span>{m.statut.charAt(0).toUpperCase() + m.statut.slice(1)}</span>
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right space-x-2 whitespace-nowrap">
                          {/* Suspension action */}
                          <button
                            onClick={() => toggleUserStatut(m.id)}
                            title="Suspendre ou Débloquer le compte"
                            className="rounded border border-gray-100 p-1 bg-white hover:bg-gray-50 text-gray-400 hover:text-red-700 transition"
                          >
                            <Ban className="h-3.5 w-3.5" />
                          </button>
                          
                          {/* Switch & view chamber */}
                          <button
                            onClick={() => {
                              // Force set selected member in global state
                              useAppState().viewAsMember(m.id);
                              onOpenChambre();
                            }}
                            className="rounded bg-[#1B3A6B] text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider hover:bg-[#12284C] inline-flex items-center space-x-1.5"
                          >
                            <span>Entrer Chambre</span>
                            <ArrowRight className="h-3 w-3 text-[#C9A84C]" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* Quick Audits & Monthly Synthèse Forms */}
          {activeTab === 'quick-evaluation' && (
            <motion.div
              key="admin-tab-audits"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-2"
            >
              {/* Left Column: Approve pending achievements */}
              <div className="rounded-lg border border-[#F3EFE9] bg-white p-6 shadow-sm space-y-4">
                <h3 className="font-serif text-sm font-semibold text-[#1B3A6B] border-b pb-2">
                  Audits d'Accomplissements d'Excellence
                </h3>
                
                {selectedAccForValid ? (
                  <form onSubmit={handleAccValidation} className="space-y-4 text-xs font-sans">
                    <div className="rounded bg-slate-50 border p-4 space-y-2">
                      <div className="flex justify-between font-bold text-[#1B3A6B]">
                        <span>Titre: {selectedAccForValid.titre}</span>
                        <span className="text-[10px] text-gray-400 font-mono">Date: {selectedAccForValid.dateRealisation}</span>
                      </div>
                      <p className="text-xs text-gray-600 italic">" {selectedAccForValid.description || 'Pas de description'} "</p>
                      
                      {/* Document simulator proofs list */}
                      {selectedAccForValid.preuves && selectedAccForValid.preuves.length > 0 && (
                        <div className="text-[10px] text-gray-400 font-mono pt-2 border-t flex items-center space-x-1">
                          <span>Certificat d'or joint :</span>
                          <span className="underline font-bold text-gray-800">{selectedAccForValid.preuves[0].nomOriginal} ({selectedAccForValid.preuves[0].tailleOctets / 1000} Ko)</span>
                        </div>
                      )}
                    </div>
                    
                    <div>
                      <label htmlFor="aud-feedback" className="block text-xs font-bold uppercase text-gray-700 mb-1">Votre commentaire élogieux ou recommandation</label>
                      <textarea
                        id="aud-feedback"
                        value={accFeedback}
                        onChange={(e) => setAccFeedback(e.target.value)}
                        rows={3}
                        required
                        placeholder="Ex: Sophie, votre rigueur a permis de lever un jalon historique. L'article 4 est validé sans réserve."
                        className="w-full text-xs rounded border border-gray-200 p-2.5 focus:border-[#C9A84C]"
                      />
                    </div>

                    <div className="flex space-x-2">
                      <button
                        type="submit"
                        className="rounded bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 text-xs font-bold font-serif uppercase tracking-wider flex items-center space-x-1"
                      >
                        <Award className="h-4 w-4" />
                        <span>Homologuer l'exploit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedAccForValid(null)}
                        className="rounded border border-gray-100 hover:bg-gray-50 text-gray-500 px-5 py-2.5 text-xs"
                      >
                        Ignorer
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-12 text-xs text-gray-400 italic">
                    Aucun nouvel accomplissement en attente d'homologation. Tout est à jour !
                  </div>
                )}
              </div>

              {/* Right Column: Write synthesis bilans */}
              <div className="rounded-lg border border-[#F3EFE9] bg-white p-6 shadow-sm space-y-4">
                <h3 className="font-serif text-sm font-semibold text-[#1B3A6B] border-b pb-2">
                  Rédaction des Synthèses Mensuelles (Bilan Mai 2026)
                </h3>
                
                <form onSubmit={handleBilanCoachSubmit} className="space-y-4 text-xs font-sans">
                  <div>
                    <label htmlFor="bil-member-select" className="block text-xs font-bold uppercase text-gray-700 mb-1">Sélectionner le membre de lignée</label>
                    <select
                      id="bil-member-select"
                      value={selectedMemForBilan}
                      onChange={(e) => setSelectedMemForBilan(e.target.value)}
                      className="w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                    >
                      <option value="">Sélectionner</option>
                      {users.filter(u => u.role === 'membre').map(m => (
                        <option key={m.id} value={m.id}>{m.prenom} {m.nom} ({m.profession})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="bil-synthesis-text" className="block text-xs font-bold uppercase text-gray-700 mb-1">Votre Synthèse stratégique & déontologique</label>
                    <textarea
                      id="bil-synthesis-text"
                      value={coachBilanText}
                      onChange={(e) => setCoachBilanText(e.target.value)}
                      rows={5}
                      required
                      placeholder="Ex: Sophie, votre feuille de route démontre un engagement moral hors pair. Concentrez-vous désormais sur la sanctuarisation de vos jeudis..."
                      className="w-full text-xs rounded border border-gray-200 p-2.5 focus:border-[#C9A84C]"
                    />
                  </div>

                  {bilanSuccessMsg && (
                    <div className="rounded bg-emerald-50 border border-emerald-100 p-3 text-xs text-emerald-800">
                      {bilanSuccessMsg}
                    </div>
                  )}

                  <div>
                    <button
                      type="submit"
                      className="rounded bg-[#1B3A6B] hover:bg-[#12284C] text-white px-5 py-2.5 text-xs font-bold font-serif uppercase tracking-wider inline-flex items-center space-x-1.5"
                    >
                      <Sparkles className="h-4 w-4 text-[#C9A84C]" />
                      <span>Publier la synthèse dans sa Chambre</span>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
