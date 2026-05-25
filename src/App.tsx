/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppStateProvider, useAppState } from './components/shared/StateContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LandingPage from './components/shared/LandingPage';
import AdhesionStepper from './components/shared/AdhesionStepper';
import FeedIndex from './components/feed/FeedIndex';
import ChambreIndex from './components/chambre/ChambreIndex';
import AdminDashboard from './components/admin/AdminDashboard';
import EditorialCalendar from './components/admin/EditorialCalendar';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const [activeSection, setActiveSection] = useState<string>('landing');
  const { currentUser } = useAppState();

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'landing':
      case 'landing-steps':
      case 'landing-faq':
        return (
          <LandingPage
            onJoinClick={() => handleNavigate('adhesion-stepper')}
            onNavigateToSection={handleNavigate}
          />
        );
      case 'adhesion-stepper':
        return (
          <AdhesionStepper
            onSuccess={() => handleNavigate('admin-dashboard')}
            onNavigateHome={() => handleNavigate('landing')}
          />
        );
      case 'feed':
        return <FeedIndex />;
      case 'chambre':
        return <ChambreIndex />;
      case 'admin-dashboard':
      case 'admin-members':
        return (
          <AdminDashboard
            onOpenChambre={() => handleNavigate('chambre')}
            onOpenCalendar={() => handleNavigate('admin-calendar')}
          />
        );
      case 'admin-calendar':
        return <EditorialCalendar />;
      default:
        return (
          <LandingPage
            onJoinClick={() => handleNavigate('adhesion-stepper')}
            onNavigateToSection={handleNavigate}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-sand">
      {/* Simulation Banner */}
      <div className="bg-[#141414] border-b border-white/10 text-center py-2.5 px-4 flex flex-col sm:flex-row items-center justify-center gap-2 text-[12px] font-sans text-zinc-300">
        <span className="font-bold text-[#D4AF37] uppercase tracking-wider bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded px-2.5 py-0.5">Note de Découverte :</span>
        <p>Cette application est une simulation interactive du Cahier des Charges. Utilisez le menu <strong className="text-[#F4D06F] font-semibold">"Simulateur"</strong> dans la barre supérieure pour explorer les rôles de <strong>Membres</strong> ou de <strong>Coach (Admin)</strong> !</p>
      </div>

      <Header onNavigate={handleNavigate} activeSection={activeSection} />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          >
            {renderActiveSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <AppContent />
    </AppStateProvider>
  );
}
