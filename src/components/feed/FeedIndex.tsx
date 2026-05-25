import React, { useState } from 'react';
import { useAppState } from '../shared/StateContext';
import { Publication, PublicationCategory } from '../../types';
import PublicationCard from './PublicationCard';
import FeedFilters from './FeedFilters';
import Modal from '../shared/Modal';
import { Layers, Lightbulb, TrendingUp, Sparkles, Pin, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FeedIndex() {
  const { publications, toggleReaction, currentUser } = useAppState();

  const [selectedCategory, setSelectedCategory] = useState<PublicationCategory | 'all'>('all');
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [selectedPub, setSelectedPub] = useState<Publication | null>(null);

  // Extract available months in ISO format YYYY-MM
  const availableMonths = Array.from(
    new Set(
      publications
        .filter(p => p.statut === 'publiee')
        .map(p => p.datePublication.slice(0, 7))
    )
  ).sort().reverse() as string[];

  // Filter published items (or drafts if user is Admin Coach!)
  const viewablePubs = publications.filter(p => {
    if (p.statut === 'publiee') return true;
    if (currentUser?.role === 'admin') return true; // coach can see drafts/scheduled items
    return false;
  });

  // Filter category
  let filtered = viewablePubs.filter(p => selectedCategory === 'all' || p.categorie === selectedCategory);

  // Filter month
  if (selectedMonth !== 'all') {
    filtered = filtered.filter(p => p.datePublication.startsWith(selectedMonth));
  }

  // Sort: Pinned (epingle) first, then chronological inverse
  const sortedPubs = [...filtered].sort((a, b) => {
    if (a.epingle && !b.epingle) return -1;
    if (!a.epingle && b.epingle) return 1;
    return new Date(b.datePublication).getTime() - new Date(a.datePublication).getTime();
  });

  const handleReact = (pubId: string, type: 'like' | 'merci' | 'inspirant') => {
    toggleReaction(pubId, type);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Visual Welcome Ribbon */}
      <div className="mb-8 border-b border-white/5 pb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] tracking-widest text-[#D4AF37] uppercase font-mono font-bold">
            Espace de Partage & d'Orientation
          </span>
          <h2 className="font-serif text-2xl font-bold sm:text-3xl text-zinc-100 tracking-tight">
            Fil Communautaire de Réflexion
          </h2>
          <p className="text-xs text-zinc-400 font-light mt-1">
            Notes stratégiques, inspirations de conformité et ressources confidentielles distribuées par Mr PHILIPPE MUMBA PM5.
          </p>
        </div>
        
        {/* Connection detail stats */}
        <div className="flex items-center space-x-2 text-[10px] text-zinc-400 bg-[#141414] border border-white/5 rounded-lg px-3 py-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <span>Dernière note consultée aujourd'hui</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        
        {/* Left filter side panel */}
        <div className="lg:col-span-1">
          <FeedFilters
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedMonth={selectedMonth}
            onSelectMonth={setSelectedMonth}
            availableMonths={availableMonths}
          />
        </div>

        {/* Central timeline of posts list */}
        <div className="lg:col-span-3 space-y-6">
          {sortedPubs.length === 0 ? (
            <div className="rounded-lg border border-dashed border-white/10 bg-[#141414] p-16 text-center text-xs text-zinc-500 italic">
              Aucune publication d'orientation ne correspond à vos critères de recherche.
            </div>
          ) : (
            <div className="space-y-6">
              {sortedPubs.map(pub => (
                <PublicationCard
                   key={pub.id}
                  publication={pub}
                  onSelect={setSelectedPub}
                  onReact={handleReact}
                />
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Fullscreen premium reader modal */}
      <Modal
        isOpen={!!selectedPub}
        onClose={() => setSelectedPub(null)}
        title={selectedPub?.titre || 'Lecture stratégique'}
      >
        {selectedPub && (
          <div className="space-y-6 py-2 select-text bg-[#141414] text-zinc-100">
            {/* Meta headers */}
            <div className="flex items-center space-x-3 text-xs border-b border-white/5 pb-4">
              <span className="rounded bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-2.5 py-0.5 font-bold uppercase tracking-wider text-[9px]">
                {selectedCategory === 'all' ? selectedPub.categorie : selectedCategory}
              </span>
              <span className="text-zinc-400 font-mono text-[10px]">
                Publiée le {new Date(selectedPub.datePublication).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>

            {/* Complete content lines */}
            <div 
              className="text-sm text-zinc-200 leading-relaxed font-serif prose prose-invert prose-slate max-w-none space-y-4"
              dangerouslySetInnerHTML={{ __html: selectedPub.contenu }}
            />

            {/* Downloader box if files exist */}
            {selectedPub.fichiersJoints.length > 0 && (
              <div className="rounded border border-white/5 bg-[#0B0B0B] p-4 space-y-2 lg:p-5">
                <span className="text-[10px] uppercase font-bold text-zinc-400 flex items-center">
                  <Award className="h-4 w-4 mr-1 text-[#D4AF37]" />
                  Ressources & Documents joints à télécharger
                </span>
                <div className="flex flex-col space-y-2">
                  {selectedPub.fichiersJoints.map((f, idx) => (
                    <button
                      key={idx}
                      onClick={() => alert(`Fichier ${f.nom} téléchargé en sécurité.`)}
                      className="text-left py-2 px-3 bg-[#141414] border border-white/5 rounded font-mono text-xs text-[#D4AF37] font-medium hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition duration-200 flex items-center space-x-2"
                    >
                      <span className="inline-block h-2 w-2 rounded-full bg-[#D4AF37]"></span>
                      <span>{f.nom}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quick interactive reactions footer */}
            <div className="border-t border-white/5 pt-4 flex items-center space-x-4">
              <span className="text-xs text-zinc-400 font-bold uppercase">Réagir à cette note :</span>
              <div className="flex space-x-2">
                <button
                  onClick={() => { handleReact(selectedPub.id, 'like'); setSelectedPub(prev => prev ? { ...prev, reactions: { ...prev.reactions, like: prev.reactions.like + (prev.reactions.userReaction === 'like' ? -1 : 1), userReaction: prev.reactions.userReaction === 'like' ? undefined : 'like' } } : null); }}
                  className={`rounded border px-3.5 py-1.5 text-xs font-mono font-medium transition ${
                    selectedPub.reactions.userReaction === 'like' 
                      ? 'bg-blue-950/40 text-blue-300 border-blue-800/30 font-semibold' 
                      : 'border-white/5 hover:bg-white/5 text-zinc-400 bg-transparent'
                  }`}
                >
                  👍 Like ({selectedPub.reactions.like})
                </button>
                <button
                  onClick={() => { handleReact(selectedPub.id, 'merci'); setSelectedPub(prev => prev ? { ...prev, reactions: { ...prev.reactions, merci: prev.reactions.merci + (prev.reactions.userReaction === 'merci' ? -1 : 1), userReaction: prev.reactions.userReaction === 'merci' ? undefined : 'merci' } } : null); }}
                  className={`rounded border px-3.5 py-1.5 text-xs font-mono font-medium transition ${
                    selectedPub.reactions.userReaction === 'merci' 
                      ? 'bg-rose-950/40 text-rose-300 border-rose-800/30 font-semibold' 
                      : 'border-white/5 hover:bg-white/5 text-zinc-400 bg-transparent'
                  }`}
                >
                  ❤️ Merci ({selectedPub.reactions.merci})
                </button>
                <button
                  onClick={() => { handleReact(selectedPub.id, 'inspirant'); setSelectedPub(prev => prev ? { ...prev, reactions: { ...prev.reactions, inspirant: prev.reactions.inspirant + (prev.reactions.userReaction === 'inspirant' ? -1 : 1), userReaction: prev.reactions.userReaction === 'inspirant' ? undefined : 'inspirant' } } : null); }}
                  className={`rounded border px-3.5 py-1.5 text-xs font-mono font-medium transition ${
                    selectedPub.reactions.userReaction === 'inspirant' 
                      ? 'bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/30 font-semibold' 
                      : 'border-white/5 hover:bg-white/5 text-zinc-400 bg-transparent'
                  }`}
                >
                  ✨ Inspirant ({selectedPub.reactions.inspirant})
                </button>
              </div>
            </div>

          </div>
        )}
      </Modal>

    </div>
  );
}
