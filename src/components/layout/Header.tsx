import React, { useState, useEffect } from 'react';
import { useAppState } from '../shared/StateContext';
import { Bell, Shield, User as UserIcon, LogOut, ChevronDown, Check, Menu, X, Landmark, Globe, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import GlobalSearch from '../shared/GlobalSearch';
import Logo from '../shared/Logo';

interface HeaderProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export default function Header({ onNavigate, activeSection }: HeaderProps) {
  const {
    currentUser,
    users,
    notifications,
    markNotificationRead,
    viewAsVisitor,
    viewAsMember,
    viewAsCoach
  } = useAppState();

  const [simMenuOpen, setSimMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const activeNotifications = notifications.filter(n => !n.lu && (currentUser ? n.userId === currentUser.id : false));
  const activeMembersOnly = users.filter(u => u.role === 'membre' && u.statut === 'actif');

  const handleSelectSim = (type: 'visitor' | 'coach' | string) => {
    if (type === 'visitor') viewAsVisitor();
    else if (type === 'coach') viewAsCoach();
    else viewAsMember(type);
    
    setSimMenuOpen(false);
    onNavigate(type === 'visitor' ? 'landing' : type === 'coach' ? 'admin-dashboard' : 'feed');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0B0B]/80 backdrop-blur-md border-b border-white/10 text-white shadow-lg transition-luxury">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div 
          onClick={() => currentUser ? onNavigate('feed') : onNavigate('landing')}
          className="cursor-pointer transition-luxury hover:opacity-90"
        >
          <Logo variant="horizontal" height={72} />
        </div>

        {/* Global Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {currentUser ? (
            <>
              {currentUser.role === 'admin' ? (
                <>
                  <button
                    onClick={() => onNavigate('admin-dashboard')}
                    className={`nav-link text-sm font-medium tracking-wide transition-luxury hover:text-[#D4AF37] ${
                      activeSection === 'admin-dashboard' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1' : 'text-gray-200'
                    }`}
                  >
                    Tableau de Bord
                  </button>
                  <button
                    onClick={() => onNavigate('feed')}
                    className={`nav-link text-sm font-medium tracking-wide transition-luxury hover:text-[#D4AF37] ${
                      activeSection === 'feed' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1' : 'text-gray-200'
                    }`}
                  >
                    Fil Communautaire
                  </button>
                  <button
                    onClick={() => onNavigate('admin-members')}
                    className={`nav-link text-sm font-medium tracking-wide transition-luxury hover:text-[#D4AF37] ${
                      activeSection === 'admin-members' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1' : 'text-gray-200'
                    }`}
                  >
                    Membres
                  </button>
                  <button
                    onClick={() => onNavigate('admin-calendar')}
                    className={`nav-link text-sm font-medium tracking-wide transition-luxury hover:text-[#D4AF37] ${
                      activeSection === 'admin-calendar' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1' : 'text-gray-200'
                    }`}
                  >
                    Calendrier Éditorial
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => onNavigate('feed')}
                    className={`nav-link text-sm font-medium tracking-wide transition-luxury hover:text-[#D4AF37] ${
                      activeSection === 'feed' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1' : 'text-gray-200'
                    }`}
                  >
                    Espace Communautaire
                  </button>
                  <button
                    onClick={() => onNavigate('chambre')}
                    className={`nav-link text-sm font-medium tracking-wide transition-luxury hover:text-[#D4AF37] ${
                      activeSection === 'chambre' ? 'text-[#D4AF37] border-b-2 border-[#D4AF37] pb-1' : 'text-gray-200'
                    }`}
                  >
                    Ma Chambre Personnelle
                  </button>
                </>
              )}
            </>
          ) : (
            <>
              <button
                onClick={() => onNavigate('landing')}
                className="text-sm font-medium text-gray-200 hover:text-[#D4AF37] transition-luxury"
              >
                Accueil
              </button>
              <button
                onClick={() => onNavigate('landing-steps')}
                className="text-sm font-medium text-gray-200 hover:text-[#D4AF37] transition-luxury"
              >
                Fonctionnement
              </button>
              <button
                onClick={() => onNavigate('landing-faq')}
                className="text-sm font-medium text-gray-200 hover:text-[#D4AF37] transition-luxury"
              >
                FAQ
              </button>
            </>
          )}
        </nav>

        {/* User Status Switcher / Sim & Action Center */}
        <div className="flex items-center space-x-4">
          {/* Global Search Button */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 pl-3 pr-4 py-1.5 text-xs text-gray-200 hover:bg-white/10 hover:text-[#D4AF37] transition duration-200 cursor-pointer"
            title="Rechercher (Ctrl+K)"
          >
            <Search className="h-4 w-4 text-[#D4AF37]" />
            <span className="hidden lg:inline text-[11px] font-medium font-sans">Rechercher</span>
            <span className="hidden xl:inline text-[9px] uppercase font-mono tracking-widest bg-white/10 text-gray-300 px-1 py-0.2 rounded font-semibold scale-95 ml-1">K</span>
          </button>

          {/* Interactive Profile Simulator Badge */}
          <div className="relative">
            <button
              id="role-switcher-btn"
              onClick={() => setSimMenuOpen(!simMenuOpen)}
              className="flex items-center space-x-2 rounded-full border border-[#D4AF37]/60 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-luxury"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="hidden sm:inline">Simulateur :</span>
              <span className="font-serif text-[#D4AF37] tracking-wide">
                {currentUser ? (currentUser.role === 'admin' ? 'Coach (Admin)' : `${currentUser.prenom}`) : 'Visiteur Public'}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#D4AF37]" />
            </button>

            <AnimatePresence>
              {simMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setSimMenuOpen(false)}></div>
                  <motion.div
                    id="role-switcher-panel"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 z-50 w-64 rounded-xl bg-[#141414] text-white border border-[#D4AF37]/30 shadow-2xl backdrop-blur-md"
                  >
                    <div className="border-b border-white/10 bg-white/5 px-4 py-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                        Changer de Rôle d'Étude
                      </p>
                    </div>
                    <div className="p-1.5 space-y-1">
                      {/* Visitor Option */}
                      <button
                        onClick={() => handleSelectSim('visitor')}
                        className={`flex w-full items-center justify-between rounded px-3 py-2 text-left text-xs ${
                          currentUser === null
                            ? 'bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/40 font-semibold'
                            : 'hover:bg-white/5 text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <Globe className="h-3.5 w-3.5" />
                          <span>Visiteur Public (Anonyme)</span>
                        </div>
                        {currentUser === null && <Check className="h-3.5 w-3.5 text-[#D4AF37]" />}
                      </button>

                      {/* Coach Admin Option */}
                      <button
                        onClick={() => handleSelectSim('coach')}
                        className={`flex w-full items-center justify-between rounded px-3 py-2 text-left text-xs ${
                          currentUser?.role === 'admin'
                            ? 'bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/40 font-semibold'
                            : 'hover:bg-white/5 text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <Shield className="h-3.5 w-3.5" />
                          <span>Coach : Mr PHILIPPE MUMBA PM5</span>
                        </div>
                        {currentUser?.role === 'admin' && <Check className="h-3.5 w-3.5 text-[#D4AF37]" />}
                      </button>

                      {/* Divider for members */}
                      <div className="border-t border-white/10 my-1 py-1 px-3">
                        <span className="text-[10px] uppercase font-bold text-zinc-400">
                          Membres Actifs
                        </span>
                      </div>

                      {/* Members list */}
                      {activeMembersOnly.map(m => (
                        <button
                          key={m.id}
                          onClick={() => handleSelectSim(m.id)}
                          className={`flex w-full items-center justify-between rounded px-3 py-2 text-left text-xs ${
                            currentUser?.id === m.id
                              ? 'bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/40 font-semibold'
                              : 'hover:bg-white/5 text-zinc-300'
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <img
                              src={m.avatarUrl}
                              alt={m.prenom}
                              className="h-5 w-5 rounded-full object-cover ring-1 ring-[#D4AF37]/40"
                            />
                            <div>
                              <span>{m.prenom} {m.nom}</span>
                              <span className="block text-[9px] text-zinc-400 font-normal">
                                {m.profession}
                              </span>
                            </div>
                          </div>
                          {currentUser?.id === m.id && <Check className="h-3.5 w-3.5 text-[#D4AF37]" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications and Profile section */}
          {currentUser && (
            <>
              {/* Notification Popover Icon */}
              <div className="relative">
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative rounded-full p-1.5 hover:bg-white/10 transition-luxury"
                >
                  <Bell className="h-5.5 w-5.5" />
                  {activeNotifications.length > 0 && (
                    <span className="absolute right-1 top-1.5 flex h-2.5 w-2.5 rounded-full bg-[#D4AF37]">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4AF37] opacity-75"></span>
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)}></div>
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className="absolute right-0 mt-2 z-50 w-80 max-h-96 overflow-y-auto rounded-xl bg-[#141414] text-white border border-[#D4AF37]/30 shadow-2xl backdrop-blur-md"
                      >
                        <div className="border-b border-white/10 bg-white/5 px-4 py-3 flex justify-between items-center">
                          <span className="text-xs uppercase font-bold tracking-wider text-[#D4AF37]">
                            Alertes de votre Cercle
                          </span>
                          <span className="rounded bg-[#D4AF37]/25 border border-[#D4AF37]/30 px-1.5 py-0.5 text-[10px] font-bold text-[#F4D06F]">
                            {activeNotifications.length} nouvelles
                          </span>
                        </div>
                        <div className="divide-y divide-white/10">
                          {activeNotifications.length > 0 ? (
                            activeNotifications.map(n => (
                              <div
                                key={n.id}
                                className="p-4 hover:bg-white/5 flex flex-col space-y-1 text-xs cursor-pointer"
                                onClick={() => {
                                  markNotificationRead(n.id);
                                  setNotifOpen(false);
                                  if (n.lien === 'adhesions') onNavigate('admin-dashboard');
                                  else if (n.lien === 'feed') onNavigate('feed');
                                  else if (n.lien === 'chambre') onNavigate('chambre');
                                }}
                              >
                                <div className="flex justify-between items-start">
                                  <span className="font-bold text-white">{n.titre}</span>
                                  <span className="text-[9px] text-zinc-450">
                                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </span>
                                </div>
                                <p className="text-zinc-400 line-clamp-2">{n.corps}</p>
                              </div>
                            ))
                          ) : (
                            <div className="p-6 text-center text-xs text-zinc-400 italic">
                              Aucune nouvelle notification
                            </div>
                          )}
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Joined Portal Button for members */}
              {currentUser.role === 'membre' && (
                <button
                  onClick={() => onNavigate('chambre')}
                  className="hidden lg:flex items-center space-x-1 rounded bg-[#D4AF37] hover:bg-[#F4D06F] font-serif px-3 py-1.5 text-xs font-semibold text-black shadow-sm transition-luxury"
                >
                  <Landmark className="h-3.5 w-3.5" />
                  <span>Ma Chambre</span>
                </button>
              )}
            </>
          )}

          {/* Action Button for Visitors */}
          {!currentUser && (
            <button
              onClick={() => onNavigate('adhesion-stepper')}
              className="rounded bg-[#D4AF37] hover:bg-[#F4D06F] px-4 py-2 font-serif text-xs font-bold leading-none uppercase tracking-widest text-[#0B0B0B] transition-luxury shadow"
            >
              Rejoindre le groupe
            </button>
          )}

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white rounded p-1 hover:bg-white/10"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#141414]"
          >
            <div className="px-4 py-4 space-y-3">
              {currentUser ? (
                currentUser.role === 'admin' ? (
                  <>
                    <button
                      onClick={() => { onNavigate('admin-dashboard'); setMobileMenuOpen(false); }}
                      className="block w-full text-left py-2 text-sm text-gray-200 hover:text-[#D4AF37]"
                    >
                      Tableau de bord
                    </button>
                    <button
                      onClick={() => { onNavigate('feed'); setMobileMenuOpen(false); }}
                      className="block w-full text-left py-2 text-sm text-gray-200 hover:text-[#D4AF37]"
                    >
                      Fil Communautaire
                    </button>
                    <button
                      onClick={() => { onNavigate('admin-members'); setMobileMenuOpen(false); }}
                      className="block w-full text-left py-2 text-sm text-gray-200 hover:text-[#D4AF37]"
                    >
                      Membres
                    </button>
                    <button
                      onClick={() => { onNavigate('admin-calendar'); setMobileMenuOpen(false); }}
                      className="block w-full text-left py-2 text-sm text-gray-200 hover:text-[#D4AF37]"
                    >
                      Calendrier éditorial
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => { onNavigate('feed'); setMobileMenuOpen(false); }}
                      className="block w-full text-left py-2 text-sm text-gray-200 hover:text-[#D4AF37]"
                    >
                      Espace Communautaire
                    </button>
                    <button
                      onClick={() => { onNavigate('chambre'); setMobileMenuOpen(false); }}
                      className="block w-full text-left py-2 text-sm text-gray-200 hover:text-[#D4AF37]"
                    >
                      Chambre Personnelle
                    </button>
                  </>
                )
              ) : (
                <>
                  <button
                    onClick={() => { onNavigate('landing'); setMobileMenuOpen(false); }}
                    className="block w-full text-left py-2 text-sm text-gray-200"
                  >
                    Accueil
                  </button>
                  <button
                    onClick={() => { onNavigate('adhesion-stepper'); setMobileMenuOpen(false); }}
                    className="block w-full font-serif font-bold text-[#D4AF37]"
                  >
                    Rejoindre le Cercle
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <GlobalSearch 
        isOpen={searchOpen} 
        onClose={() => setSearchOpen(false)} 
        onNavigate={onNavigate} 
      />
    </header>
  );
}
