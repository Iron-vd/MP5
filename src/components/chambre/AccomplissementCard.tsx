import React, { useState } from 'react';
import { Accomplissement } from '../../types';
import { Calendar, Paperclip, CheckCircle2, AlertCircle, Eye, ShieldAlert, Award } from 'lucide-react';
import Modal from '../shared/Modal';

interface AccomplissementCardProps {
  key?: any;
  accomplissement: Accomplissement;
  isCoachView?: boolean;
}

export default function AccomplissementCard({ accomplissement, isCoachView = false }: AccomplissementCardProps) {
  const [selectedProof, setSelectedProof] = useState<any>(null);

  const formattedDate = new Date(accomplissement.dateRealisation).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className={`relative rounded-lg border bg-white p-6 shadow-sm overflow-hidden transition-luxury ${
      accomplissement.valideParCoach ? 'border-[#C9A84C]/60 bg-gradient-to-br from-[#FAF8F5] to-white' : 'border-[#F3EFE9]'
    }`}>
      
      {/* Visual Validation Stamp Ribbon */}
      {accomplissement.valideParCoach && (
        <div className="absolute top-4 right-4 stamp-validation text-[10px] font-bold text-[#C9A84C] bg-white border border-[#C9A84C] py-1 px-3 uppercase tracking-widest leading-none shadow-md pointer-events-none">
          ✔ Validé d'Excellence
        </div>
      )}

      {/* Header date */}
      <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-mono mb-3">
        <Calendar className="h-3.5 w-3.5" />
        <span>Réalisé le {formattedDate}</span>
      </div>

      {/* Main Title & Dec */}
      <div className="space-y-2 pr-16 select-text mb-4">
        <h4 className="font-serif text-base font-bold text-[#1B3A6B] leading-snug">
          {accomplissement.titre}
        </h4>
        {accomplissement.description && (
          <p className="text-xs text-gray-600 leading-relaxed font-light">
            {accomplissement.description}
          </p>
        )}
      </div>

      {/* Preuves / Proofs upload items */}
      {accomplissement.preuves.length > 0 && (
        <div className="bg-[#FAF8F5] rounded border border-gray-100 p-3.5 mb-4 space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 flex items-center">
            <Paperclip className="h-3.5 w-3.5 mr-1 text-[#C9A84C]" />
            Preuves de validation ({accomplissement.preuves.length})
          </span>
          <div className="flex flex-wrap gap-2">
            {accomplissement.preuves.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedProof(p)}
                className="inline-flex items-center space-x-1.5 rounded border border-gray-200 bg-white px-3 py-1.5 text-xs text-[#1B3A6B] font-medium hover:border-[#C9A84C] hover:bg-[#FAF8F5] transition duration-200"
              >
                <Eye className="h-3.5 w-3.5 text-[#C9A84C]" />
                <span className="font-mono text-[10px] truncate max-w-[150px]">{p.nomOriginal}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Coach Validation feedback section */}
      {accomplissement.valideParCoach ? (
        <div className="rounded border border-emerald-200 bg-emerald-50/15 p-4 flex flex-col space-y-1">
          <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider flex items-center">
            <CheckCircle2 className="h-3.5 w-3.5 mr-1 text-emerald-600" />
            Certificat & Recommandation du Coach
          </span>
          <p className="text-xs font-serif text-emerald-800 leading-relaxed italic">
            " {accomplissement.commentaireCoach || "L'accomplissement est certifié valide au regard des exigences d'excellence de la charte de gouvernance."} "
          </p>
        </div>
      ) : (
        <div className="rounded border border-amber-200 bg-amber-50/20 p-4 flex flex-col space-y-1">
          <span className="text-[10px] uppercase font-bold text-amber-800 tracking-wider flex items-center">
            <AlertCircle className="h-3.5 w-3.5 mr-1 text-[#C9A84C]" />
            En attente d'audit déontologique
          </span>
          <p className="text-xs text-amber-900/80 font-light">
            Mr PHILIPPE MUMBA PM5 examine votre preuve déposée d'un instant à l'autre d'évaluation.
          </p>
        </div>
      )}

      {/* Interactive visual proof viewer modal simulation */}
      <Modal
        isOpen={!!selectedProof}
        onClose={() => setSelectedProof(null)}
        title="Prévisualisation Confidentielle du Document"
      >
        {selectedProof && (
          <div className="text-center space-y-6 py-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm bg-emerald-50 text-emerald-600 border border-emerald-100 shadow-xs mb-4">
              <Award className="h-8 w-8 text-[#C9A84C]" />
            </div>
            
            <div className="space-y-1">
              <h4 className="font-serif text-lg font-bold text-gray-900">{selectedProof.nomOriginal}</h4>
              <p className="text-xs text-gray-400 font-mono">Format: {selectedProof.typeMime} | Taille: {(selectedProof.tailleOctets / 1024).toFixed(1)} Ko</p>
            </div>

            {/* Document body preview mock */}
            <div className="rounded border border-dashed border-gray-200 bg-[#FAF8F5] p-12 text-xs text-gray-500 italic space-y-3 font-serif max-w-md mx-auto">
              <ShieldAlert className="h-8 w-8 text-[#C9A84C] mx-auto opacity-75 animate-pulse" />
              <p className="font-sans font-bold text-[10px] tracking-widest text-[#1B3A6B] uppercase leading-none">Aperçu Sécurisé Bloqué</p>
              <p className="leading-relaxed">Le cryptage d'excellence de niveau 3 protège ce document contre de simples prévisualisations web externes ouvertes. Téléchargez le document ou consultez l'auditeur pour une vérification interne.</p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  console.log(`Téléchargement sécurisé de ${selectedProof.nomOriginal} initié.`);
                  setSelectedProof(null);
                }}
                className="rounded bg-[#1B3A6B] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#12284C] transition"
              >
                Télécharger la preuve originale chiffrée
              </button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
}
