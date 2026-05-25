import React from 'react';
import { Publication, PublicationCategory } from '../../types';
import { Pin, Download, Calendar, ThumbsUp, Heart, Sparkles, Eye } from 'lucide-react';

interface PublicationCardProps {
  key?: any;
  publication: Publication;
  onSelect: (pub: Publication) => void;
  onReact: (pubId: string, type: 'like' | 'merci' | 'inspirant') => void;
}

export default function PublicationCard({ publication, onSelect, onReact }: PublicationCardProps) {
  
  const getCategoryTheme = (category: PublicationCategory) => {
    switch (category) {
      case 'strategie':
        return { bg: 'bg-indigo-950/40 text-indigo-300 border-indigo-800/30', label: 'Stratégie' };
      case 'inspiration':
        return { bg: 'bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/20', label: 'Inspiration' };
      case 'exercice':
        return { bg: 'bg-emerald-950/40 text-emerald-300 border-emerald-800/30', label: 'Exercice Pratique' };
      case 'ressource':
        return { bg: 'bg-cyan-950/40 text-cyan-300 border-cyan-800/20', label: 'Ressources' };
      case 'annonce':
        return { bg: 'bg-rose-950/40 text-rose-300 border-rose-800/30', label: 'Annonce' };
      default:
        return { bg: 'bg-white/5 text-zinc-300 border-white/10', label: 'Général' };
    }
  };

  const theme = getCategoryTheme(publication.categorie);
  const formattedDate = new Date(publication.datePublication).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const getReactionIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <ThumbsUp className="h-3.5 w-3.5" />;
      case 'merci':
        return <Heart className="h-3.5 w-3.5" />;
      case 'inspirant':
        return <Sparkles className="h-3.5 w-3.5" />;
      default:
        return null;
    }
  };

  return (
    <div className={`relative rounded-lg border p-6 shadow-sm transition-luxury hover:border-[#D4AF37]/40 hover:shadow-[0_4px_24px_rgba(212,175,55,0.06)] ${
      publication.epingle 
        ? 'border-[#D4AF37]/40 bg-gradient-to-br from-[#1A1A1A] to-[#141414]' 
        : 'border-white/5 bg-[#141414]'
    }`}>
      
      {/* Pinned Tag Badge */}
      {publication.epingle && (
        <div className="absolute top-4 right-4 flex items-center space-x-1 text-[#D4AF37]">
          <Pin className="h-3.5 w-3.5 fill-[#D4AF37]" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Épinglé</span>
        </div>
      )}

      {/* Card Header metadata */}
      <div className="flex items-center space-x-3 mb-4">
        <span className={`rounded border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${theme.bg}`}>
          {theme.label}
        </span>
        <div className="flex items-center text-[11px] text-zinc-400 font-mono">
          <Calendar className="h-3 w-3 mr-1 text-[#D4AF37]" />
          <span>{formattedDate}</span>
        </div>
      </div>

      {/* Title */}
      <h3 
        onClick={() => onSelect(publication)}
        className="font-serif text-lg font-bold text-zinc-100 hover:text-[#D4AF37] cursor-pointer tracking-tight mb-3 transition-luxury"
      >
        {publication.titre}
      </h3>

      {/* HTML Content Preview */}
      <div 
        onClick={() => onSelect(publication)}
        className="text-xs text-zinc-300 line-clamp-3 leading-relaxed mb-4 font-light cursor-pointer prose prose-sm max-w-none hover:text-zinc-100 transition-colors"
        dangerouslySetInnerHTML={{ __html: publication.contenu }}
      />

      {/* Attachments Section */}
      {publication.fichiersJoints.length > 0 && (
        <div className="border-t border-white/5 pt-3.5 mb-4 flex flex-wrap gap-2">
          {publication.fichiersJoints.map((file, idx) => (
            <a
              key={idx}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert(`Téléchargement de ${file.nom} (Mode Simulation)`);
              }}
              className="inline-flex items-center space-x-2 rounded bg-white/5 border border-white/5 px-3 py-1.5 text-[11px] font-semibold text-zinc-300 hover:bg-[#D4AF37]/10 hover:text-white transition-luxury"
            >
              <Download className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="font-mono truncate max-w-[200px]">{file.nom}</span>
            </a>
          ))}
        </div>
      )}

      {/* Card Footer ReactBar */}
      <div className="flex items-center justify-between border-t border-white/5 pt-4">
        {/* Interactive reactions */}
        <div className="flex items-center space-x-3 text-xs text-zinc-400 font-medium">
          
          <button
            onClick={() => onReact(publication.id, 'like')}
            className={`flex items-center space-x-1 rounded px-2.5 py-1 border transition ${
              publication.reactions.userReaction === 'like'
                ? 'bg-blue-950/40 text-blue-300 border-blue-800/30 font-semibold'
                : 'border-transparent hover:bg-white/5 text-zinc-400'
            }`}
          >
            {getReactionIcon('like')}
            <span className="font-mono">{publication.reactions.like || 0}</span>
          </button>

          <button
            onClick={() => onReact(publication.id, 'merci')}
            className={`flex items-center space-x-1 rounded px-2.5 py-1 border transition ${
              publication.reactions.userReaction === 'merci'
                ? 'bg-rose-950/40 text-rose-300 border-rose-800/30 font-semibold'
                : 'border-transparent hover:bg-white/5 text-zinc-400'
            }`}
          >
            {getReactionIcon('merci')}
            <span className="font-mono">{publication.reactions.merci || 0}</span>
          </button>

          <button
            onClick={() => onReact(publication.id, 'inspirant')}
            className={`flex items-center space-x-1 rounded px-2.5 py-1 border transition ${
              publication.reactions.userReaction === 'inspirant'
                ? 'bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/30 font-semibold'
                : 'border-transparent hover:bg-white/5 text-zinc-400'
            }`}
          >
            {getReactionIcon('inspirant')}
            <span className="font-mono">{publication.reactions.inspirant || 0}</span>
          </button>

        </div>

        {/* View Details Button */}
        <button
          onClick={() => onSelect(publication)}
          className="flex items-center space-x-1 text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] hover:text-[#F4D06F] transition"
        >
          <Eye className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>Lire la note</span>
        </button>
      </div>

    </div>
  );
}
