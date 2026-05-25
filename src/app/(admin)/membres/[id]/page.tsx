import React, { useEffect } from 'react';
import { useAppState } from '../../../../components/shared/StateContext';
import ChambreIndex from '../../../../components/chambre/ChambreIndex';

interface PageProps {
  params: {
    id: string;
  };
}

export default function Page({ params }: PageProps) {
  const { viewAsCoach, selectMemberToView } = useAppState();
  
  // Resolve member ID slug from path. Using default demo fallback if undefined
  const memberId = params?.id || 'user-sophie';

  useEffect(() => {
    // Set simulator view contexts
    viewAsCoach();
    selectMemberToView(memberId);
  }, [memberId]);

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded p-4 text-xs font-light text-amber-800 flex justify-between items-center">
        <span>Aperçu de Chambre Actif — Mode Supervision par Mr PHILIPPE MUMBA PM5</span>
        <span className="font-mono text-[10px] bg-amber-100 px-2 py-0.5 rounded">ID: {memberId}</span>
      </div>
      <ChambreIndex />
    </div>
  );
}
