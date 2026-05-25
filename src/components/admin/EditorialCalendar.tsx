import React, { useState } from 'react';
import { useAppState } from '../shared/StateContext';
import { Publication, PublicationCategory } from '../../types';
import { Calendar, Layers, Plus, FileText, CheckCheck, RefreshCw, Pin, Trash2, Copy, Clock, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function EditorialCalendar() {
  const {
    publications,
    createPublication,
    duplicatePublication
  } = useAppState();

  const [filterCat, setFilterCat] = useState<PublicationCategory | 'all'>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPost, setNewPost] = useState({
    titre: '',
    contenu: '',
    categorie: 'strategie' as PublicationCategory,
    statut: 'planifie' as 'publiee' | 'planifie' | 'brouillon',
    datePublication: new Date().toISOString().split('T')[0],
    heure: '08:00',
    epingle: false,
    fichiersJoints: [] as { url: string; nom: string; type: string }[]
  });

  const [newFileName, setNewFileName] = useState('');

  // Filtering publications
  const filteredPubs = publications.filter(p => filterCat === 'all' || p.categorie === filterCat);

  const getStatusColor = (statut: Publication['statut']) => {
    switch (statut) {
      case 'publiee':
        return 'bg-emerald-500 text-white';
      case 'planifie':
        return 'bg-amber-500 text-white';
      case 'brouillon':
        return 'bg-indigo-300 text-white';
    }
  };

  const getStatusLabel = (statut: Publication['statut']) => {
    switch (statut) {
      case 'publiee': return 'Publiée';
      case 'planifie': return 'Planifiée';
      case 'brouillon': return 'Brouillon';
    }
  };

  const handleCreatePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.titre.trim() || !newPost.contenu.trim()) return;

    createPublication({
      titre: newPost.titre,
      contenu: newPost.contenu,
      categorie: newPost.categorie,
      statut: newPost.statut,
      datePublication: `${newPost.datePublication}T${newPost.heure}:00Z`,
      epingle: newPost.epingle,
      fichiersJoints: newPost.fichiersJoints
    });

    // Reset Form
    setNewPost({
      titre: '',
      contenu: '',
      categorie: 'strategie',
      statut: 'planifie',
      datePublication: new Date().toISOString().split('T')[0],
      heure: '08:00',
      epingle: false,
      fichiersJoints: []
    });
    setNewFileName('');
    setShowCreateModal(false);
    alert("Félicitations. Publication ajoutée avec succès au calendrier éditorial.");
  };

  const handleAddAttachment = () => {
    if (!newFileName.trim()) return;
    setNewPost(p => ({
      ...p,
      fichiersJoints: [...p.fichiersJoints, { url: '#', nom: newFileName.trim(), type: 'pdf' }]
    }));
    setNewFileName('');
  };

  // Build simulated monthly calendar grid (May 2026)
  // May 2026 starts on Friday (index 5)
  const daysInMonth = 31;
  const startDayOffset = 4; // index 4 represents Friday
  const calendarCells = Array.from({ length: daysInMonth + startDayOffset });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#F3EFE9] pb-6">
        <div>
          <span className="text-[10px] tracking-widest text-[#C9A84C] uppercase font-mono font-bold">
            Planification & Ligne Éditoriale
          </span>
          <h2 className="font-serif text-2xl font-bold sm:text-3xl text-[#1B3A6B] tracking-tight">
            Calendrier Éditorial Visuel
          </h2>
          <p className="text-xs text-gray-500 font-light mt-1">Gérez vos 30 jours de publications planifiées, reprogrammez en un clic et préparez vos brouillons.</p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="rounded bg-[#1B3A6B] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#12284C] transition inline-flex items-center space-x-1.5"
        >
          <Plus className="h-4 w-4 text-[#C9A84C]" />
          <span>Planifier un contenu</span>
        </button>
      </div>

      {/* Grid calendar + detail list */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        
        {/* Visual Monthly Grid (May 2026) */}
        <div className="lg:col-span-2 rounded-lg border border-[#F3EFE9] bg-white p-6 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-[#FAF8F5]">
            <h3 className="font-serif text-sm font-semibold text-[#1B3A6B] flex items-center space-x-1.5">
              <Calendar className="h-4.5 w-4.5 text-[#C9A84C]" />
              <span>Mai 2026</span>
            </h3>
            
            {/* Color keys */}
            <div className="flex items-center space-x-3 text-[9px] font-bold">
              <div className="flex items-center space-x-1">
                <span className="h-2 w-2 rounded bg-emerald-500"></span>
                <span>Publiée</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="h-2 w-2 rounded bg-amber-500"></span>
                <span>Planifiée</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="h-2 w-2 rounded bg-indigo-300"></span>
                <span>Brouillon</span>
              </div>
            </div>
          </div>

          {/* Grid Headers */}
          <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] uppercase font-bold text-gray-400">
            <div>Lu</div>
            <div>Ma</div>
            <div>Me</div>
            <div>Je</div>
            <div>Ve</div>
            <div>Sa</div>
            <div>Di</div>
          </div>

          {/* Grid Cells */}
          <div className="grid grid-cols-7 gap-1.5 h-72">
            {calendarCells.map((_, idx) => {
              const isCell = idx >= startDayOffset;
              const dayNum = idx - startDayOffset + 1;
              const cellDateStr = isCell ? `2026-05-${dayNum.toString().padStart(2, '0')}` : '';
              
              const dayPubs = isCell 
                ? FilterCalendarPubs(publications, cellDateStr)
                : [];

              return (
                <div
                  key={idx}
                  className={`rounded border border-gray-100 p-1 flex flex-col justify-between text-left h-full overflow-hidden transition ${
                    isCell ? 'bg-[#FAF8F5]/30' : 'bg-transparent border-none'
                  }`}
                >
                  {isCell && (
                    <>
                      <span className="font-mono text-[9px] font-bold text-gray-400">{dayNum}</span>
                      <div className="space-y-1 overflow-hidden mt-1 flex-1 flex flex-col justify-end">
                        {dayPubs.map(p => (
                          <div
                            key={p.id}
                            title={`${p.titre} (${getStatusLabel(p.statut)})`}
                            className={`rounded text-[8px] font-bold px-1.5 py-0.5 whitespace-nowrap overflow-hidden text-ellipsis ${getStatusColor(p.statut)}`}
                          >
                            {p.titre}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Rapid Actions & details pane */}
        <div className="rounded-lg border border-[#F3EFE9] bg-white p-6 shadow-sm space-y-5">
          <h3 className="font-serif text-xs font-bold uppercase tracking-wider text-gray-400 border-b pb-2">
            Gestion du Flux Éditorial (Duplication / Édition)
          </h3>
          
          <div className="divide-y divide-gray-100 space-y-4">
            {publications.map(p => (
              <div key={p.id} className="pt-4 first:pt-0 space-y-2 text-xs">
                <div className="flex justify-between items-start">
                  <span className={`rounded-full px-2 py-0.5 text-[8px] font-bold uppercase ${getStatusColor(p.statut)}`}>
                    {getStatusLabel(p.statut)}
                  </span>
                  <div className="flex items-center space-x-1.5">
                    {/* Duplicate button */}
                    <button
                      onClick={() => {
                        duplicatePublication(p.id);
                        alert("Note dupliquée en tant que brouillon avec succès.");
                      }}
                      title="Dupliquer la publication"
                      className="rounded hover:bg-slate-50 border p-1 border-gray-100 text-gray-500 hover:text-indigo-700"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <h4 className="font-serif font-bold text-[#1B3A6B] leading-none">{p.titre}</h4>
                  <p className="text-[10px] text-gray-400 font-mono">Prévue: {new Date(p.datePublication).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Structured Create post Modal collapsible */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowCreateModal(false)}></div>
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative z-10 w-full max-w-xl rounded-lg bg-white p-6 md:p-8 shadow-2xl border border-gray-100 overflow-hidden"
            >
              <h3 className="font-serif text-lg font-bold text-[#1B3A6B] border-b pb-3.5 mb-5 flex items-center space-x-1">
                <Sparkles className="h-5 w-5 text-[#C9A84C]" />
                <span>Rédiger et Planifier au Fil Communautaire</span>
              </h3>

              <form onSubmit={handleCreatePostSubmit} className="space-y-4 text-xs font-sans">
                <div>
                  <label htmlFor="cal-tit" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Titre de la Note</label>
                  <input
                    id="cal-tit"
                    type="text"
                    value={newPost.titre}
                    onChange={(e) => setNewPost(p => ({ ...p, titre: e.target.value }))}
                    className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                    placeholder="La Clarté de la Vision Morale..."
                    required
                  />
                </div>

                <div>
                  <label htmlFor="cal-cont" className="block text-xs font-bold uppercase tracking-wider text-gray-700">Contenu (Rich Text HTML)</label>
                  <textarea
                    id="cal-cont"
                    value={newPost.contenu}
                    onChange={(e) => setNewPost(p => ({ ...p, contenu: e.target.value }))}
                    rows={4}
                    className="mt-1 block w-full font-mono rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                    placeholder="<p>Rédigez ici votre contenu d'excellence...</p>"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">Catégorie Thématique</label>
                    <select
                      value={newPost.categorie}
                      onChange={(e) => setNewPost(p => ({ ...p, categorie: e.target.value as any }))}
                      className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                    >
                      <option value="strategie">Stratégie</option>
                      <option value="inspiration">Inspiration</option>
                      <option value="exercice">Exercices Pratiques</option>
                      <option value="ressource">Ressources & Guides</option>
                      <option value="annonce">Annonce</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">Statut de Validation</label>
                    <select
                      value={newPost.statut}
                      onChange={(e) => setNewPost(p => ({ ...p, statut: e.target.value as any }))}
                      className="mt-1 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-xs"
                    >
                      <option value="planifie">Planifiée (Date d'échéance)</option>
                      <option value="publiee">Publiée immédiatement</option>
                      <option value="brouillon">Brouillon</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">Date de Publication</label>
                    <input
                      type="date"
                      value={newPost.datePublication}
                      onChange={(e) => setNewPost(p => ({ ...p, datePublication: e.target.value }))}
                      className="mt-1 block w-full rounded border px-3 py-2 text-xs"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">Heure Précise (UTC)</label>
                    <input
                      type="time"
                      value={newPost.heure}
                      onChange={(e) => setNewPost(p => ({ ...p, heure: e.target.value }))}
                      className="mt-1 block w-full rounded border px-3 py-2 text-xs"
                      required
                    />
                  </div>
                </div>

                {/* Pin toggle */}
                <div className="flex items-center space-x-2 pt-1">
                  <input
                    id="cal-pin"
                    type="checkbox"
                    checked={newPost.epingle}
                    onChange={(e) => setNewPost(p => ({ ...p, epingle: e.target.checked }))}
                    className="h-4 w-4 rounded border-gray-300 accent-[#C9A84C]"
                  />
                  <label htmlFor="cal-pin" className="text-xs text-gray-700 font-bold uppercase cursor-pointer">Épingler cet avertissement d'excellence en haut du fil</label>
                </div>

                {/* Attachments form */}
                <div className="border-t border-gray-100 pt-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">Documents attachés au fil</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      placeholder="Nom_Du_Fichier_Ressource.pdf"
                      className="flex-1 rounded border px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleAddAttachment}
                      className="rounded bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 font-bold"
                    >
                      Ajouter
                    </button>
                  </div>
                  {newPost.fichiersJoints.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {newPost.fichiersJoints.map((f, idx) => (
                        <span key={idx} className="rounded bg-sky-50 border px-2.5 py-1 text-[10px] font-mono">{f.nom}</span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex justify-end space-x-2 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="rounded px-4 py-2 text-xs hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="rounded bg-[#1B3A6B] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
                  >
                    Planifier
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Helpers
function FilterCalendarPubs(pubs: Publication[], dateStr: string) {
  return pubs.filter(p => {
    // split to ISO date YYYY-MM-DD
    const pDateStr = p.datePublication.split('T')[0];
    return pDateStr === dateStr;
  });
}
