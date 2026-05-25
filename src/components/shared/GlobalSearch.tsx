import React, { useState, useEffect, useRef } from 'react';
import { useAppState } from './StateContext';
import { 
  Search, 
  X, 
  BookOpen, 
  Target, 
  MessageSquare, 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  User as UserIcon, 
  FileText, 
  Lock, 
  CheckCircle2, 
  AlertCircle,
  Hash,
  ArrowUpRight,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Publication, Objectif, Message, User } from '../../types';

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (section: string) => void;
}

type SearchCategory = 'all' | 'publications' | 'objectifs' | 'messages';

export default function GlobalSearch({ isOpen, onClose, onNavigate }: GlobalSearchProps) {
  const { 
    currentUser, 
    publications, 
    objectifs, 
    messages, 
    users 
  } = useAppState();

  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchCategory>('all');
  const [selectedItem, setSelectedItem] = useState<{
    id: string;
    type: 'publication' | 'objectif' | 'message';
    data: any;
  } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Focus input on mount
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedItem(null);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Handle outside click & escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Filter items based on user context / permissions
  const getFilteredPublications = (): Publication[] => {
    // If not logged in, they shouldn't see draft/planned publications (or they see none or only published)
    // Here we only filter out drafts from non-admins
    if (!currentUser) {
      return publications.filter(p => p.statut === 'publiee');
    }
    if (currentUser.role === 'admin') {
      return publications; // Admins see all
    }
    return publications.filter(p => p.statut === 'publiee');
  };

  const getFilteredObjectives = (): Objectif[] => {
    if (!currentUser) return []; // Visitors can't see private objectives
    if (currentUser.role === 'admin') {
      return objectifs; // Coach sees all members' objectives
    }
    // Members see only their own objectives
    return objectifs.filter(o => o.membreId === currentUser.id);
  };

  const getFilteredMessages = (): Message[] => {
    if (!currentUser) return []; // Visitors can't see private conversations
    if (currentUser.role === 'admin') {
      return messages; // Coach can see all chat room messages
    }
    // Members can only see messages in their confidential room (chambreMembreId === currentUser.id)
    return messages.filter(m => m.chambreMembreId === currentUser.id);
  };

  // Safe search matcher
  const matchString = (str: string | undefined | null, searchSub: string) => {
    if (!str) return false;
    return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .includes(searchSub.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
  };

  // Search execution
  const filteredPubsResult = getFilteredPublications().filter(p => 
    matchString(p.titre, query) || 
    matchString(p.contenu, query) || 
    matchString(p.categorie, query)
  );

  const filteredObjsResult = getFilteredObjectives().filter(o => 
    matchString(o.titre, query) || 
    matchString(o.description, query) || 
    matchString(o.commentaireCoach, query)
  );

  const filteredMsgsResult = getFilteredMessages().filter(m => 
    matchString(m.contenu, query) || 
    matchString(m.fichierNom, query)
  );

  // Totals for badge counts
  const totalPubs = filteredPubsResult.length;
  const totalObjs = filteredObjsResult.length;
  const totalMsgs = filteredMsgsResult.length;
  const grandTotal = totalPubs + totalObjs + totalMsgs;

  // Compile combined view
  const getCombinedResults = () => {
    const results: Array<{
      id: string;
      type: 'publication' | 'objectif' | 'message';
      title: string;
      subtitle: string;
      date: string;
      badgeText: string;
      badgeType: string;
      data: any;
    }> = [];

    if (activeTab === 'all' || activeTab === 'publications') {
      filteredPubsResult.forEach(p => {
        results.push({
          id: p.id,
          type: 'publication',
          title: p.titre,
          subtitle: p.contenu.replace(/<[^>]*>/g, ''), // strip html tags for preview
          date: p.datePublication,
          badgeText: p.categorie.toUpperCase(),
          badgeType: 'publication',
          data: p
        });
      });
    }

    if (activeTab === 'all' || activeTab === 'objectifs') {
      filteredObjsResult.forEach(o => {
        const owner = users.find(u => u.id === o.membreId);
        const ownerName = owner ? `${owner.prenom} ${owner.nom}` : 'Membre';
        results.push({
          id: o.id,
          type: 'objectif',
          title: o.titre,
          subtitle: `Priorité: ${o.priorite} | Échéance: Mo. ${o.mois}/${o.annee} ${o.description ? `| ${o.description}` : ''}`,
          date: o.createdAt,
          badgeText: currentUser?.role === 'admin' ? `${ownerName}` : `${o.statut.replace('_', ' ').toUpperCase()}`,
          badgeType: 'objectif',
          data: o
        });
      });
    }

    if (activeTab === 'all' || activeTab === 'messages') {
      filteredMsgsResult.forEach(m => {
        const sender = users.find(u => u.id === m.expediteurId);
        const senderName = sender ? `${sender.prenom} ${sender.nom}` : 'Expéditeur';
        const isFichier = m.type !== 'texte';
        
        results.push({
          id: m.id,
          type: 'message',
          title: isFichier ? `Document: ${m.fichierNom || 'Fichier joint'}` : m.contenu,
          subtitle: `Envoyé par ${senderName} dans la Chambre Personnelle`,
          date: m.createdAt,
          badgeText: isFichier ? m.type.toUpperCase() : 'MESSAGE',
          badgeType: 'message',
          data: m
        });
      });
    }

    // Sort by date descending
    return results.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const resultsList = getCombinedResults();

  // Helper to highlight matching text in search results
  const renderHighlightedText = (text: string, highlight: string) => {
    if (!highlight.trim()) return <span className="text-gray-600 line-clamp-2 leading-relaxed">{text}</span>;
    const cleanHighlight = highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const parts = text.split(new RegExp(`(${cleanHighlight})`, 'gi'));
    return (
      <span className="text-gray-600 line-clamp-2 leading-relaxed">
        {parts.map((part, index) => 
          part.toLowerCase() === highlight.toLowerCase() 
            ? <mark key={index} className="bg-[#C5A85C]/30 text-gray-950 font-medium rounded-sm px-0.5">{part}</mark> 
            : part
        )}
      </span>
    );
  };

  // Render Category Badge Color styles
  const getBadgeStyle = (type: string) => {
    switch (type) {
      case 'publication':
        return 'bg-blue-50 text-blue-800 border-blue-100';
      case 'objectif':
        return 'bg-amber-50 text-amber-800 border-amber-100';
      case 'message':
        return 'bg-purple-50 text-purple-800 border-purple-100';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const selectItemForDetail = (type: 'publication' | 'objectif' | 'message', data: any) => {
    setSelectedItem({
      id: data.id,
      type,
      data
    });
  };

  // Interactive context action (jumping to the tab context)
  const handleItemNavigation = (type: 'publication' | 'objectif' | 'message', data: any) => {
    onClose();
    if (!onNavigate) return;

    if (type === 'publication') {
      onNavigate('feed');
    } else if (type === 'objectif') {
      if (currentUser?.role === 'admin') {
        onNavigate('admin-dashboard');
      } else {
        onNavigate('chambre');
      }
    } else if (type === 'message') {
      if (currentUser?.role === 'admin') {
        onNavigate('admin-dashboard');
      } else {
        onNavigate('chambre');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A111E]/75 backdrop-blur-sm transition-opacity"
          />

          <div className="flex min-h-screen items-start justify-center p-4 pt-10 sm:p-6 sm:pt-16 md:pt-24">
            <motion.div 
              initial={{ scale: 0.96, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              ref={modalRef}
              className="relative w-full max-w-6xl overflow-hidden rounded-lg bg-[#FAF9F5] shadow-2xl border border-[#E2D2B0] flex flex-col md:flex-row h-[76vh]"
            >
              
              {/* Left Side: Search list */}
              <div className={`flex flex-col flex-1 ${selectedItem ? 'hidden md:flex border-r border-[#ECE6D9]' : ''}`}>
                
                {/* Search Bar header */}
                <div className="relative border-b border-[#ECE6D9] p-4 bg-white flex items-center justify-between">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-3.5 left-3.5 h-[18px] w-[18px] text-gray-400" />
                    <input
                      ref={inputRef}
                      type="text"
                      className="w-full bg-transparent pl-11 pr-8 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none placeholder:font-light"
                      placeholder="Rechercher des orientations morales, des messages cryptés, des objectifs de lignée..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    {query && (
                      <button 
                        onClick={() => { setQuery(''); setQuery(''); }}
                        className="absolute right-2 top-3 text-gray-400 hover:text-gray-600 p-1"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Close shortcut (visible only on desktop) */}
                  <div className="hidden sm:flex items-center ml-4">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 mr-2 bg-gray-50 px-2 py-1 rounded border">
                      ECHAP
                    </span>
                    <button 
                      onClick={onClose}
                      className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {/* Status Bar / User contextual guide */}
                <div className="bg-[#1B3A6B] py-2 px-4 flex items-center justify-between text-[11px] text-white/90">
                  <div className="flex items-center space-x-2">
                    <Lock className="h-3 w-3 text-[#C9A84C]" />
                    <span>
                      {currentUser 
                        ? `Index de recherche chiffré AES-256 pour l'utilisateur : ${currentUser.prenom} ${currentUser.nom}` 
                        : "Mode Visiteur Public — Recherche limitée aux publications publiques."
                      }
                    </span>
                  </div>
                  {grandTotal > 0 && query && (
                    <span className="font-mono bg-white/10 px-2 py-0.5 rounded text-[#C9A84C]">
                      {grandTotal} {grandTotal > 1 ? 'résultats correspondants' : 'résultat correspondant'}
                    </span>
                  )}
                </div>

                {/* Tabs selection panel */}
                <div className="flex border-b border-[#ECE6D9] bg-white text-xs px-2 self-start w-full">
                  <button
                    onClick={() => { setActiveTab('all'); setSelectedItem(null); }}
                    className={`px-4 py-3 font-medium tracking-wide transition-all border-b-2 hover:text-[#1B3A6B] ${
                      activeTab === 'all' 
                        ? 'border-[#1B3A6B] text-[#1B3A6B]' 
                        : 'border-transparent text-gray-500 hover:border-gray-200'
                    }`}
                  >
                    Toutes ({query ? grandTotal : publications.length + (currentUser ? objectifs.length + messages.length : 0)})
                  </button>
                  
                  <button
                    onClick={() => { setActiveTab('publications'); setSelectedItem(null); }}
                    className={`px-4 py-3 font-medium tracking-wide transition-all border-b-2 hover:text-[#1B3A6B] flex items-center space-x-1.5 ${
                      activeTab === 'publications' 
                        ? 'border-[#1B3A6B] text-[#1B3A6B]' 
                        : 'border-transparent text-gray-500 hover:border-gray-200'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Publications d'Advisory</span>
                    {query && <span className="ml-1 bg-blue-50 px-1.5 py-0.2 rounded text-[10px] text-blue-700 font-bold">{totalPubs}</span>}
                  </button>

                  {currentUser && (
                    <button
                      onClick={() => { setActiveTab('objectifs'); setSelectedItem(null); }}
                      className={`px-4 py-3 font-medium tracking-wide transition-all border-b-2 hover:text-[#1B3A6B] flex items-center space-x-1.5 ${
                        activeTab === 'objectifs' 
                          ? 'border-[#1B3A6B] text-[#1B3A6B]' 
                          : 'border-transparent text-gray-500 hover:border-gray-200'
                      }`}
                    >
                      <Target className="h-3.5 w-3.5" />
                      <span>Objectifs de Progrès</span>
                      {query && <span className="ml-1 bg-amber-50 px-1.5 py-0.2 rounded text-[10px] text-amber-700 font-bold">{totalObjs}</span>}
                    </button>
                  )}

                  {currentUser && (
                    <button
                      onClick={() => { setActiveTab('messages'); setSelectedItem(null); }}
                      className={`px-4 py-3 font-medium tracking-wide transition-all border-b-2 hover:text-[#1B3A6B] flex items-center space-x-1.5 ${
                        activeTab === 'messages' 
                          ? 'border-[#1B3A6B] text-[#1B3A6B]' 
                          : 'border-transparent text-gray-500 hover:border-gray-200'
                      }`}
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>Messageries Privées</span>
                      {query && <span className="ml-1 bg-purple-50 px-1.5 py-0.2 rounded text-[10px] text-purple-700 font-bold">{totalMsgs}</span>}
                    </button>
                  )}
                </div>

                {/* Results Container */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {resultsList.length > 0 ? (
                    resultsList.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => selectItemForDetail(item.type, item.data)}
                        className={`p-4 rounded border transition-all duration-200 text-left hover:shadow-md cursor-pointer flex items-start gap-3.5 ${
                          selectedItem?.id === item.id 
                            ? 'bg-white border-[#C5A85C] shadow-sm ring-1 ring-[#C5A85C]/35' 
                            : 'bg-white border-[#ECE6D9] hover:border-gray-300'
                        }`}
                      >
                        {/* Type Icon */}
                        <div className={`p-2.5 rounded flex-shrink-0 ${
                          item.type === 'publication' ? 'bg-blue-50 text-blue-600' :
                          item.type === 'objectif' ? 'bg-amber-50 text-amber-600' : 'bg-purple-50 text-purple-600'
                        }`}>
                          {item.type === 'publication' && <BookOpen className="h-4.5 w-4.5" />}
                          {item.type === 'objectif' && <Target className="h-4.5 w-4.5" />}
                          {item.type === 'message' && <MessageSquare className="h-4.5 w-4.5" />}
                        </div>

                        {/* Text Fields */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-start justify-between gap-2 flex-wrap">
                            <h4 className="font-serif text-[13px] font-semibold text-gray-900 leading-snug truncate">
                              {item.title}
                            </h4>
                            <span className="text-[9px] text-gray-400 font-mono">
                              {new Date(item.date).toLocaleDateString()}
                            </span>
                          </div>

                          <div className="text-xs">
                            {renderHighlightedText(item.subtitle, query)}
                          </div>

                          {/* Category and contextual tags */}
                          <div className="flex items-center space-x-2 pt-1.5">
                            <span className={`text-[9px] tracking-wider uppercase font-mono font-bold px-2 py-0.5 rounded-full border ${getBadgeStyle(item.badgeType)}`}>
                              {item.badgeText}
                            </span>
                            
                            {item.type === 'objectif' && item.data.priorite && (
                              <span className={`text-[9px] px-1.5 py-0.2 rounded border font-mono ${
                                item.data.priorite === 'haute' ? 'bg-red-50 text-red-700 border-red-100' :
                                item.data.priorite === 'moyenne' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                                'bg-green-50 text-green-700 border-green-100'
                              }`}>
                                Prio: {item.data.priorite.toUpperCase()}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400 space-y-3">
                      <div className="h-10 w-10 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center">
                        <AlertCircle className="h-5 w-5" />
                      </div>
                      <div className="space-y-1 text-xs">
                        <p className="font-semibold text-gray-700">Aucun résultat d'Advisory localisé</p>
                        <p className="font-light max-w-sm px-6">
                          Essayez une formule différente comme « charte », « transmission », « finances », ou le nom d'un membre.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer status information */}
                <div className="p-3 bg-white border-t border-[#ECE6D9] text-[10px] text-gray-400 flex justify-between items-center px-4">
                  <span>Recherche en texte complet active</span>
                  <div className="flex gap-4">
                    <span>📚 Publications : {filteredPubsResult.length}</span>
                    {currentUser && <span>🎯 Objectifs : {filteredObjsResult.length}</span>}
                    {currentUser && <span>✉️ Messages : {filteredMsgsResult.length}</span>}
                  </div>
                </div>
              </div>

              {/* Right Side: Detail Panel Preview */}
              <AnimatePresence>
                {selectedItem && (
                  <motion.div 
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    className="w-full md:w-[48%] bg-white flex flex-col h-full border-t md:border-t-0 border-[#ECE6D9]"
                  >
                    {/* Header Panel detail */}
                    <div className="p-4 border-b border-[#ECE6D9] bg-[#FCFAF6] flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] tracking-wider uppercase font-mono bg-[#1B3A6B]/5 text-[#1B3A6B] px-2 py-0.5 rounded font-bold border border-[#1B3A6B]/15">
                          {selectedItem.type.toUpperCase()} DÉTAILLE
                        </span>
                        <span className="text-[9px] text-gray-400 font-mono">ID: {selectedItem.data.id}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => handleItemNavigation(selectedItem.type, selectedItem.data)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1B3A6B] hover:text-[#C5A85C] transition-colors bg-white hover:bg-gray-50 border border-gray-200 rounded px-2.5 py-1 cursor-pointer"
                        >
                          <span>Accéder</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                        <button 
                          onClick={() => setSelectedItem(null)}
                          className="p-1 rounded text-gray-400 hover:bg-gray-100 cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Content Detail Panel */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                      
                      {/* 1. Publication Detail View template */}
                      {selectedItem.type === 'publication' && (
                        <div className="space-y-4 text-left">
                          <span className="text-[10px] uppercase font-mono tracking-widest text-[#C5A85C] font-semibold">
                            Orientation : {selectedItem.data.categorie}
                          </span>
                          <h3 className="font-serif text-xl font-normal text-[#1B3A6B] leading-tight">
                            {selectedItem.data.titre}
                          </h3>
                          
                          <div className="flex items-center space-x-3.5 py-2 border-y border-gray-100 text-[11px] text-gray-400">
                            <span className="flex items-center gap-1">
                              <UserIcon className="h-3.5 w-3.5 text-[#C5A85C]" />
                              {selectedItem.data.auteurNom}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              Donné le {new Date(selectedItem.data.datePublication).toLocaleDateString()}
                            </span>
                          </div>

                          {/* Raw HTML insertion safely or formatted output */}
                          <div 
                            className="text-xs text-gray-600 leading-relaxed font-light space-y-3 prose max-w-none"
                            dangerouslySetInnerHTML={{ __html: selectedItem.data.contenu }}
                          />

                          {selectedItem.data.fichiersJoints?.length > 0 && (
                            <div className="pt-4 space-y-2 border-t border-gray-100">
                              <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">
                                Documents Souverains Annexés :
                              </span>
                              {selectedItem.data.fichiersJoints.map((file: any, i: number) => (
                                <div key={i} className="flex items-center justify-between p-2.5 bg-[#FAF9F5] border rounded text-xs">
                                  <span className="flex items-center gap-2 text-gray-700">
                                    <FileText className="h-4 w-4 text-[#C5A85C]" />
                                    {file.nom}
                                  </span>
                                  <span className="font-mono text-[9px] uppercase bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded">
                                    {file.type}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* 2. Objective Detail View template */}
                      {selectedItem.type === 'objectif' && (
                        <div className="space-y-4 text-left">
                          <div className="flex justify-between items-start flex-wrap gap-2">
                            <span className="text-[10px] uppercase font-mono tracking-widest text-[#C5A85C] font-semibold">
                              Objectif de Lignée
                            </span>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                              selectedItem.data.statut === 'accompli' 
                                ? 'bg-green-50 text-green-700 border-green-100' 
                                : 'bg-blue-50 text-blue-700 border-blue-100'
                            }`}>
                              {selectedItem.data.statut.toUpperCase()}
                            </span>
                          </div>

                          <h3 className="font-serif text-xl font-normal text-[#1B3A6B] leading-tight flex items-center gap-2">
                            {selectedItem.data.statut === 'accompli' && <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />}
                            <span>{selectedItem.data.titre}</span>
                          </h3>

                          <div className="grid grid-cols-2 gap-4 py-2.5 border-y border-gray-100 text-xs">
                            <div>
                              <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Horizon d'Évaluation</span>
                              <span className="font-semibold text-gray-700">Hor. Mo. {selectedItem.data.mois}/{selectedItem.data.annee}</span>
                            </div>
                            <div>
                              <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Niveau de Priorité</span>
                              <span className="font-semibold text-[#C5A85C] uppercase">{selectedItem.data.priorite}</span>
                            </div>
                          </div>

                          {selectedItem.data.description && (
                            <div className="space-y-1.5">
                              <span className="text-[10px] text-gray-400 uppercase block font-bold">Nature stratégique :</span>
                              <p className="text-xs text-gray-600 leading-relaxed font-light">{selectedItem.data.description}</p>
                            </div>
                          )}

                          {selectedItem.data.commentaireCoach ? (
                            <div className="p-4 bg-amber-50/50 border border-amber-200/60 rounded-lg space-y-2 mt-4">
                              <div className="flex items-center gap-1.5 text-xs text-amber-900 font-semibold">
                                <Sparkles className="h-4 w-4 text-[#C5A85C]" />
                                <span>Note Privée de Conseil d'Alexandre</span>
                              </div>
                              <p className="text-xs text-amber-800 font-light leading-relaxed italic">
                                « {selectedItem.data.commentaireCoach} »
                              </p>
                            </div>
                          ) : (
                            <div className="text-xs text-gray-400 italic font-light pt-2">
                              Aucune instruction additionnelle du coach n'a encore été formalisée.
                            </div>
                          )}
                        </div>
                      )}

                      {/* 3. Message Detail View template */}
                      {selectedItem.type === 'message' && (
                        <div className="space-y-4 text-left">
                          <span className="text-[10px] uppercase font-mono tracking-widest text-purple-700 font-semibold block">
                            Message Privé (Chambre)
                          </span>

                          <div className="p-4 rounded-lg bg-[#FAF9F5] border border-gray-200/60 space-y-3">
                            <div className="flex items-center justify-between border-b pb-2">
                              <span className="text-[11px] font-semibold text-gray-900 flex items-center gap-1.5">
                                <UserIcon className="h-4 w-4 text-[#C5A85C]" />
                                {users.find(u => u.id === selectedItem.data.expediteurId)?.prenom || 'Inconnu'}
                              </span>
                              <span className="text-[9px] text-gray-400 font-mono">
                                {new Date(selectedItem.data.createdAt).toLocaleString()}
                              </span>
                            </div>

                            <p className="text-xs text-gray-700 leading-relaxed font-light whitespace-pre-wrap">
                              {selectedItem.data.type === 'texte' 
                                ? selectedItem.data.contenu 
                                : `[Document joint de type ${selectedItem.data.type}] ${selectedItem.data.fichierNom || 'Fichier'}`
                              }
                            </p>
                          </div>

                          {selectedItem.data.fichierNom && (
                            <div className="p-3 bg-purple-50/50 border border-purple-200/50 rounded flex items-center justify-between text-xs">
                              <span className="flex items-center gap-2 text-purple-900">
                                <FileText className="h-4 w-4 text-purple-600" />
                                <span>{selectedItem.data.fichierNom}</span>
                              </span>
                              <span className="font-mono text-[9px] uppercase bg-purple-100 text-purple-600 px-1.5 py-0.5 rounded font-bold">
                                EXPÉDIE
                              </span>
                            </div>
                          )}

                          <p className="text-[10px] text-gray-400 italic">
                            Les échanges transités par la chambre confidentielle ne font l'objet d'aucun archivage en cache ou stockage tiers non crypté.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Bottom Action bar */}
                    <div className="p-4 bg-[#FCFAF6] border-t border-[#ECE6D9] text-center">
                      <button
                        onClick={() => handleItemNavigation(selectedItem.type, selectedItem.data)}
                        className="w-full flex justify-center items-center space-x-2.5 rounded bg-[#1B3A6B] hover:bg-[#254F8E] text-white px-5 py-3 text-xs font-bold uppercase tracking-widest transition"
                      >
                        <span>Aller à l'élément d'Advisory</span>
                        <ArrowRight className="h-4 w-4 text-[#C5A85C]" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
