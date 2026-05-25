import React from 'react';
import { useAppState } from '../../components/shared/StateContext';
import { Shield, RefreshCw } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { currentUser, viewAsCoach } = useAppState();

  // Guard: If not admin/coach role in simulation
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="bg-[#FAF9F5] min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-md w-full space-y-6 text-center bg-white p-8 rounded-lg border border-[#F2ECE0] shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <Shield className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-xl font-medium text-[#0B1E36]">
            Zone Conseillers Risques & Coach Limitée
          </h2>
          <p className="text-xs text-gray-500 leading-relaxed font-light">
            Veuillez utiliser la barre supérieure "Simulateur" pour agir en tant que Coach (Mr PHILIPPE MUMBA PM5) pour accéder au poste de pilotage.
          </p>
          <div className="pt-2">
            <button
              onClick={viewAsCoach}
              className="w-full flex justify-center items-center gap-2 py-2.5 px-4 border border-transparent rounded bg-[#0B1E36] text-white text-xs font-semibold hover:bg-[#112D4E] transition-all cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5 animate-spin-slow text-[#C5A85C]" />
              <span>Simuler la session de Mr Philippe Mumba</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0B1E36] text-white rounded-lg p-4 mb-6 flex justify-between items-center shadow-md border-b-2 border-[#C5A85C]">
          <div className="flex items-center space-x-3.5">
            <div className="h-9 w-9 bg-white/10 rounded flex items-center justify-center text-[#C5A85C]">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold font-mono tracking-wider text-[#C5A85C]">CONSOLE DE DIRECTION</p>
              <p className="text-[10px] text-slate-300 font-light">Crowmark Compliance Group — Session Active de Contrôle de Mr PHILIPPE MUMBA PM5</p>
            </div>
          </div>
          <span className="bg-[#C5A85C]/10 text-[#C5A85C] border border-[#C5A85C]/20 text-[10px] px-2.5 py-0.5 rounded font-mono">
            SECURE ADVISOR MODE
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
