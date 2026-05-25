import React from 'react';
import LandingPage from '../../components/shared/LandingPage';

interface PageProps {
  onJoinClick: () => void;
  onNavigateToSection: (section: string) => void;
}

export default function Page({ onJoinClick, onNavigateToSection }: PageProps) {
  return <LandingPage onJoinClick={onJoinClick} onNavigateToSection={onNavigateToSection} />;
}
