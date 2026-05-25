import React from 'react';
import { useAppState } from '../../components/shared/StateContext';
import { ShieldAlert, RefreshCw } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { currentUser, viewAsMember } = useAppState();

  // If not logged in as a member in simulation, provide an quick login handler
  if (!currentUser || currentUser.role !== 'membre') {
    return (
      <div className="bg-[#FAF9F5] min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-md w-full space-y-6 text-center bg-white p-8 rounded-lg border border-[#F2ECE0] shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-xl font-medium text-[#0B1E36]">
            Zone Membres Protégée
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed font-light">
            Pour accéder à cet espace, vous devez posséder un compte de membre actif agréé par la direction de Crowmark Compliance Group.
          </p>
          <div className="pt-2">
            <button
              onClick={() => viewAsMember('user-sophie')}
              className="w-full flex justify-center items-center gap-2 py-2.5 px-4 border rounded bg-[#0B1E36] text-white text-xs font-semibold hover:bg-[#112D4E] transition-all cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5 animate-spin-slow text-[#C5A85C]" />
              <span>Simuler la connexion Sophie Lefevre</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Member Layout Wrapper Header */}
        <div className="bg-white border border-[#FAF0DD] rounded-lg p-4 mb-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <img 
              src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'} 
              alt={currentUser.prenom}
              className="h-12 w-12 rounded-full object-cover border-2 border-[#C5A85C]/35"
            />
            <div>
              <h3 className="font-serif text-sm font-semibold text-[#0B1E36]">
                Espace Souverain : {currentUser.prenom} {currentUser.nom}
              </h3>
              <p className="text-[10px] text-gray-400 font-mono tracking-wider">
                MEMBRE DEPUIS LE {new Date(currentUser.dateAdhesion).toLocaleDateString()}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
              ● Statut Actif
            </span>
          </div>
        </div>

        {/* Inner Render Route */}
        {children}
      </div>
    </div>
  );
}
