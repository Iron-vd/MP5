import React, { useState } from 'react';
import { Objectif } from '../../types';
import { Calendar, AlertCircle, MessageSquare, Check, RotateCcw } from 'lucide-react';

interface ObjectifCardProps {
  key?: any;
  objectif: Objectif;
  onUpdateStatus: (id: string, nextStatus: Objectif['statut']) => void;
  isCoachView?: boolean;
}

export default function ObjectifCard({ objectif, onUpdateStatus, isCoachView = false }: ObjectifCardProps) {
  const getPriorityBadge = (p: Objectif['priorite']) => {
    switch (p) {
      case 'haute':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'moyenne':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'basse':
        return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  const getStatusBadge = (s: Objectif['statut']) => {
    switch (s) {
      case 'en_cours':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'accompli':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'reporte':
        return 'bg-slate-100 text-slate-600 border-slate-200';
      case 'abandonne':
        return 'bg-red-50 text-red-600 border-red-100';
    }
  };

  const translateStatus = (s: Objectif['statut']) => {
    switch (s) {
      case 'en_cours': return 'En Cours';
      case 'accompli': return 'Accompli';
      case 'reporte': return 'Reporté';
      case 'abandonne': return 'Abandonné';
    }
  };

  return (
    <div className={`rounded-lg border p-5 shadow-sm bg-white transition-luxury flex flex-col justify-between space-y-4 ${
      objectif.statut === 'accompli' ? 'border-emerald-200 bg-emerald-50/10' : 'border-[#F3EFE9]'
    }`}>
      
      {/* Top Badges */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className={`rounded border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${getPriorityBadge(objectif.priorite)}`}>
            Priorité {objectif.priorite}
          </span>
          <span className={`rounded border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${getStatusBadge(objectif.statut)}`}>
            {translateStatus(objectif.statut)}
          </span>
        </div>
        {objectif.dateLimite && (
          <div className="flex items-center text-[10px] text-gray-400 font-mono">
            <Calendar className="h-3.5 w-3.5 mr-1 text-gray-300" />
            <span>Échéance: {new Date(objectif.dateLimite).toLocaleDateString()}</span>
          </div>
        )}
      </div>

      {/* Main text content */}
      <div className="space-y-1.5 flex-1">
        <h4 className="font-serif text-sm font-semibold text-[#1B3A6B] leading-snug">
          {objectif.titre}
        </h4>
        {objectif.description && (
          <p className="text-xs text-gray-500 font-light leading-relaxed">
            {objectif.description}
          </p>
        )}
      </div>

      {/* Coach Commentary feedback lines if any */}
      {objectif.commentaireCoach && (
        <div className="rounded border border-amber-200 bg-amber-50/35 p-3 flex flex-col space-y-1">
          <span className="font-serif text-[10px] uppercase font-bold text-amber-900 tracking-wider flex items-center">
            <MessageSquare className="h-3 w-3 mr-1 text-[#C9A84C]" />
            Note d'orientation (Coach Alexandre)
          </span>
          <p className="text-xs font-serif text-amber-800 leading-relaxed italic">
            " {objectif.commentaireCoach} "
          </p>
        </div>
      )}

      {/* Actions buttons */}
      {!isCoachView && (
        <div className="border-t border-[#FAF8F5] pt-3.5 flex items-center justify-end space-x-2">
          {objectif.statut !== 'accompli' ? (
            <button
              onClick={() => onUpdateStatus(objectif.id, 'accompli')}
              className="flex items-center space-x-1 rounded bg-[#C9A84C] hover:bg-[#b3923b] font-serif px-3 py-1.5 text-[10px] font-bold text-[#1B3A6B] transition shadow-xs"
            >
              <Check className="h-3.5 w-3.5" />
              <span>Marquer comme accompli</span>
            </button>
          ) : (
            <button
              onClick={() => onUpdateStatus(objectif.id, 'en_cours')}
              className="flex items-center space-x-1 rounded border border-[#F3EFE9] px-3 py-1.5 text-[10px] font-medium text-gray-500 hover:bg-[#FAF8F5] transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Réouvrir l'objectif</span>
            </button>
          )}

          {objectif.statut !== 'reporte' && objectif.statut !== 'accompli' && (
            <button
              onClick={() => onUpdateStatus(objectif.id, 'reporte')}
              className="rounded border border-gray-100 hover:bg-gray-50 px-3 py-1.5 text-[10px] font-medium text-gray-500 transition"
            >
              Reporter
            </button>
          )}
        </div>
      )}

    </div>
  );
}
