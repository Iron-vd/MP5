import React from 'react';
import AdhesionStepper from '../../../components/shared/AdhesionStepper';

interface InscriptionProps {
  onSuccess?: () => void;
  onNavigateHome?: () => void;
}

export default function Page({ onSuccess, onNavigateHome }: InscriptionProps) {
  // Use fallbacks for demo simulation flow
  const handleSuccess = onSuccess || (() => {
    window.location.hash = '#admin-dashboard';
  });

  const handleHome = onNavigateHome || (() => {
    window.location.hash = '#landing';
  });

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <AdhesionStepper 
          onSuccess={handleSuccess}
          onNavigateHome={handleHome}
        />
      </div>
    </div>
  );
}
