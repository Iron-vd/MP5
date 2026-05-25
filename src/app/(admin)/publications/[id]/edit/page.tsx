import React, { useState, useEffect } from 'react';
import { useAppState } from '../../../../../components/shared/StateContext';
import { PublicationCategory } from '../../../../../types';
import { ArrowLeft, Save, Sparkles, Check } from 'lucide-react';

interface PageProps {
  params: {
    id: string;
  };
}

export default function Page({ params }: PageProps) {
  const { publications, updatePublication } = useAppState();
  const pubId = params?.id || 'pub-1';

  const originalPub = publications.find(p => p.id === pubId) || publications[0];

  const [titre, setTitre] = useState('');
  const [contenu, setContenu] = useState('');
  const [categorie, setCategorie] = useState<PublicationCategory>('strategie');
  const [statut, setStatut] = useState<'brouillon' | 'planifie' | 'publiee'>('publiee');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (originalPub) {
      setTitre(originalPub.titre);
      // Clean up internal tags if needed or keep as raw html string
      setContenu(originalPub.contenu.replace(/<[^>]*>/g, ''));
      setCategorie(originalPub.categorie);
      setStatut(originalPub.statut);
    }
  }, [originalPub]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (originalPub && updatePublication) {
      // Re-add standard html wrapping around string before saving
      const formattedHtml = `<p>${contenu.split('\n\n').join('</p><p>')}</p>`;
      
      updatePublication(originalPub.id, {
        titre,
        contenu: formattedHtml,
        categorie,
        statut
      });

      setSaved(true);
      setTimeout(() => setSaved(false), 4000);
      alert("La publication a été ré-enregistrée avec succès dans le calendrier d'excellence.");
    }
  };

  const handleBack = () => {
    window.location.hash = '#admin-calendar';
  };

  if (!originalPub) {
    return (
      <div className="bg-white p-8 rounded-lg border text-center text-gray-400">
        Publication non identifiée.
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#F2ECE0] rounded-lg p-8 shadow-sm space-y-6 font-sans">
      <div className="flex items-center justify-between">
        <button
          onClick={handleBack}
          className="inline-flex items-center space-x-2 text-xs text-gray-500 hover:text-[#0B1E36] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Retour au Calendrier</span>
        </button>

        <span className="text-[10px] uppercase font-mono tracking-widest text-[#C5A85C] bg-[#0B1E36]/5 px-2 py-0.5 rounded font-bold">
          RÉVERSION DE SOUVERAINETÉ EN COURS
        </span>
      </div>

      <div className="border-b border-[#FAF8F5] pb-4">
        <h2 className="font-serif text-xl font-normal text-[#0B1E36]">
          Modifier l'Éditorial Confidentiel
        </h2>
        <p className="text-xs text-gray-400 font-light mt-1">
          Ajustez les orientations partagées à l'ensemble du Cercle. Vos modifications seront actives instantanément.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="pub-title" className="block text-xs font-bold uppercase tracking-wider text-gray-500">
              Titre de l'orientation
            </label>
            <input
              id="pub-title"
              type="text"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              className="mt-2 block w-full rounded border border-gray-300 px-3.5 py-2.5 text-xs text-gray-800 bg-white focus:outline-none focus:ring-1 focus:ring-[#C5A85C] focus:border-[#C5A85C]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="pub-cat" className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                Catégorie
              </label>
              <select
                id="pub-cat"
                value={categorie}
                onChange={(e) => setCategorie(e.target.value as PublicationCategory)}
                className="mt-2 block w-full rounded border border-gray-300 px-3 py-2.5 text-xs text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#C5A85C]"
              >
                <option value="strategie">Philosophie/Transmission</option>
                <option value="exercice">Exercice Mensuel</option>
                <option value="inspiration">Inspiration Immédiate</option>
                <option value="annonce">Annonce d'Advising</option>
              </select>
            </div>

            <div>
              <label htmlFor="pub-status" className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                Statut de diffusion
              </label>
              <select
                id="pub-status"
                value={statut}
                onChange={(e) => setStatut(e.target.value as any)}
                className="mt-2 block w-full rounded border border-gray-300 px-3 py-2.5 text-xs text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#C5A85C]"
              >
                <option value="brouillon">Brouillon privé</option>
                <option value="planifie">Planifié pour plus tard</option>
                <option value="publiee">Publié au fil d'actualités</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="pub-content" className="block text-xs font-bold uppercase tracking-wider text-gray-500">
            Contenu textuel (HTML ou texte brut)
          </label>
          <textarea
            id="pub-content"
            rows={8}
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            className="mt-2 block w-full rounded border border-gray-300 px-3.5 py-3 text-xs text-gray-800 bg-white focus:outline-none focus:ring-1 focus:ring-[#C5A85C] font-light leading-relaxed"
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={handleBack}
            className="px-4 py-2 text-xs font-semibold text-gray-500 hover:text-gray-700 cursor-pointer"
          >
            Annuler
          </button>
          
          <button
            type="submit"
            className="flex items-center space-x-2 rounded bg-[#0B1E36] text-white px-5 py-2.5 font-serif text-xs font-bold uppercase tracking-widest hover:bg-[#112D4E] transition-all shadow cursor-pointer text-center"
          >
            {saved ? (
              <>
                <Check className="h-4 w-4 text-[#C5A85C]" />
                <span>Modifications Enregistrées !</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Enregistrer l'orientation</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
