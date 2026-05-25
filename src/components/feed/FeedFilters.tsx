import React from 'react';
import { PublicationCategory } from '../../types';
import { Layers, Lightbulb, TrendingUp, HelpCircle, FileText, Megaphone, Calendar } from 'lucide-react';

interface FeedFiltersProps {
  selectedCategory: PublicationCategory | 'all';
  onSelectCategory: (cat: PublicationCategory | 'all') => void;
  selectedMonth: string; // "all" or "YYYY-MM"
  onSelectMonth: (month: string) => void;
  availableMonths: string[];
}

export default function FeedFilters({
  selectedCategory,
  onSelectCategory,
  selectedMonth,
  onSelectMonth,
  availableMonths
}: FeedFiltersProps) {
  
  const categories: { value: PublicationCategory | 'all'; label: string; icon: any }[] = [
    { value: 'all', label: 'Toutes les catégories', icon: Layers },
    { value: 'strategie', label: 'Stratégie', icon: TrendingUp },
    { value: 'inspiration', label: 'Inspiration', icon: Lightbulb },
    { value: 'exercice', label: 'Exercices Pratiques', icon: HelpCircle },
    { value: 'ressource', label: 'Ressources & Guides', icon: FileText },
    { value: 'annonce', label: 'Annonces', icon: Megaphone },
  ];

  return (
    <div className="space-y-6">
      {/* Category filters list */}
      <div className="rounded border border-white/5 bg-[#141414] p-6 shadow-sm">
        <h3 className="font-serif text-sm font-semibold text-[#D4AF37] uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
          Thématiques
        </h3>
        <ul className="space-y-1">
          {categories.map(cat => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.value;
            return (
              <li key={cat.value}>
                <button
                  onClick={() => onSelectCategory(cat.value)}
                  className={`flex w-full items-center space-x-2.5 rounded px-3 py-2 text-left text-xs tracking-wide transition-luxury ${
                    isSelected
                      ? 'bg-[#D4AF37]/10 text-[#D4AF37] font-bold border-l-2 border-[#D4AF37]'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-[#D4AF37]'
                  }`}
                >
                  <Icon className={`h-4.5 w-4.5 ${isSelected ? 'text-[#D4AF37]' : 'text-zinc-500'}`} />
                  <span>{cat.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Month filters list */}
      <div className="rounded border border-white/5 bg-[#141414] p-6 shadow-sm">
        <h3 className="font-serif text-sm font-semibold text-[#D4AF37] uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
          Archives Mensuelles
        </h3>
        <div className="relative">
          <select
            value={selectedMonth}
            onChange={(e) => onSelectMonth(e.target.value)}
            className="w-full rounded border border-white/10 px-3 py-2 text-xs font-medium text-zinc-300 bg-[#0B0B0B] shadow-sm focus:border-[#D4AF37] focus:outline-none"
          >
            <option value="all">Tous les mois</option>
            {availableMonths.map(m => {
              const date = new Date(m + "-01");
              const label = date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
              return (
                <option key={m} value={m}>
                  {label.charAt(0).toUpperCase() + label.slice(1)}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {/* Code d'honneur déontologique */}
      <div className="rounded border border-[#D4AF37]/20 bg-gradient-to-br from-[#D4AF37]/5 to-transparent p-6 space-y-3.5">
        <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-[#D4AF37] flex items-center space-x-1.5">
          <span>Règne d'Excellence</span>
        </h4>
        <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
          Les publications diffusées ici expriment le savoir-faire déontologique de Crowmark Compliance Group. Vous pouvez réagir de manière autonome (Like, Merci, Inspirant), sans commentaires publics pour préserver la quiétude intellectuelle générale.
        </p>
      </div>
    </div>
  );
}
