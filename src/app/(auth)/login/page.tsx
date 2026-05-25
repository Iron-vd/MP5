import React, { useState } from 'react';
import { useAppState } from '../../../components/shared/StateContext';
import { ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export default function Page() {
  const { viewAsCoach, viewAsMember, users } = useAppState();
  const [email, setEmail] = useState('');
  const [roleMode, setRoleMode] = useState<'membre' | 'coach'>('membre');
  const [selectedMemberId, setSelectedMemberId] = useState('user-sophie');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (roleMode === 'coach') {
      viewAsCoach();
      window.location.hash = '#admin-dashboard';
    } else {
      viewAsMember(selectedMemberId);
      window.location.hash = '#feed';
    }
  };

  const activeMembersOnly = users.filter(u => u.role === 'membre' && u.statut === 'actif');

  return (
    <div className="min-h-screen bg-[#FAF9F5] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto w-full max-w-md space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm bg-gradient-to-br from-[#C5A85C] to-[#B39345] text-[#0B1E36] font-serif font-bold shadow-md text-xl">
          C
        </div>
        <h2 className="text-center font-serif text-3xl font-normal text-[#0B1E36] tracking-tight">
          Crowmark Compliance Group
        </h2>
        <p className="text-center text-xs tracking-widest text-[#C5A85C] uppercase font-mono">
          Espace Privé & Confidentiel
        </p>
      </div>

      <div className="mt-8 sm:mx-auto w-full max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-[#F2ECE0]">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                Mode d'accès d'étude
              </label>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRoleMode('membre')}
                  className={`py-2 px-4 border rounded text-xs font-semibold text-center transition-all ${
                    roleMode === 'membre'
                      ? 'border-[#0B1E36] bg-[#0B1E36] text-white shadow'
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Membre Initié
                </button>
                <button
                  type="button"
                  onClick={() => setRoleMode('coach')}
                  className={`py-2 px-4 border rounded text-xs font-semibold text-center transition-all ${
                    roleMode === 'coach'
                      ? 'border-[#0B1E36] bg-[#0B1E36] text-white shadow'
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Mon Coach (Admin)
                </button>
              </div>
            </div>

            {roleMode === 'membre' ? (
              <div>
                <label htmlFor="member-select" className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                  Sélectionner un compte membre
                </label>
                <div className="mt-2">
                  <select
                    id="member-select"
                    value={selectedMemberId}
                    onChange={(e) => setSelectedMemberId(e.target.value)}
                    className="block w-full rounded border-gray-300 px-3 py-2 text-xs text-gray-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#C5A85C] focus:border-[#C5A85C]"
                  >
                    {activeMembersOnly.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.prenom} {m.nom} — {m.profession}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                  Adresse e-mail du cabinet
                </label>
                <div className="mt-2 text-xs text-gray-600 bg-[#FAF9F5] p-2.5 rounded border border-dashed border-[#E2D2B0] font-mono">
                  pm5.consultingforlegacy@gmail.com
                </div>
              </div>
            )}

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded bg-[#C5A85C] text-[#0A111E] text-xs font-bold font-serif uppercase tracking-widest hover:bg-[#B39345] focus:outline-none transition-all shadow-md items-center space-x-2"
              >
                <span>Chambre d'accès Confidentiel</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          <div className="mt-6 border-t border-gray-100 pt-6">
            <div className="flex items-center space-x-2 text-[11px] text-gray-500 font-light">
              <ShieldCheck className="h-4 w-4 text-[#C5A85C]" />
              <span>Chiffrement AES-256 de bout en bout actif.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
