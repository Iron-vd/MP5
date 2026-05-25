import React, { useState, useEffect } from 'react';
import { 
  Building, 
  Home as HomeIcon, 
  Activity, 
  GraduationCap, 
  Boxes, 
  Truck, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  MessageSquareLock, 
  HelpCircle, 
  ChevronDown, 
  Sparkles, 
  CheckCircle,
  Search,
  Settings,
  Globe,
  Briefcase,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

// @ts-ignore
import slideBoardroom from '../../assets/images/slide_boardroom.png';
// @ts-ignore
import slideLegacy from '../../assets/images/slide_legacy.png';
// @ts-ignore
import slideIntelligent from '../../assets/images/slide_intelligent.png';

interface LandingProps {
  onJoinClick: () => void;
  onNavigateToSection: (section: string) => void;
}

export default function LandingPage({ onJoinClick, onNavigateToSection }: LandingProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: "slide-1",
      image: slideBoardroom,
      title: "CONSEIL ÉLITE DIRECT",
      subtitle: "Alignement managérial de présidence",
      desc: "Analyse en direct de vos dynamiques relationnelles."
    },
    {
      id: "slide-2",
      image: slideLegacy,
      title: "GOUVERNANCE DE LIGNÉE",
      subtitle: "Transmission de patrimoines d'exception",
      desc: "Création de chartes morales pérennes et durables."
    },
    {
      id: "slide-3",
      image: slideIntelligent,
      title: "CHAMBRE SÉCURISÉE",
      subtitle: "Portail d'analyse cryptographique",
      desc: "Suivi méticuleux de vos objectifs d'excellence."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const sectors = [
    {
      title: "Secteur Public & Corporatif",
      desc: "Gouvernance structurée, codes d'éthique et conformité pour les conseils de famille et de surveillance d'envergure.",
      icon: Building,
      bgImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Patrimoines & Domaines Historiques",
      desc: "Accompagnement dans la transmission physique et légale de vignobles, forêts et biens d'exception.",
      icon: HomeIcon,
      bgImage: "https://images.unsplash.com/photo-1546215364-12f3fea5d7b7?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Santé & Fondations Médicales",
      desc: "Pérennisation éthique, gouvernance hospitalière et gestion de trusts de mécénat médical.",
      icon: Activity,
      bgImage: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Éducation & Chaires Académiques",
      desc: "Financement pérenne, transition de gouvernance et alignement des bourses intergénérationnelles.",
      icon: GraduationCap,
      bgImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Manufacture & Technologies d'Avenir",
      desc: "Rollover générationnel des empires industriels et scale-up de holdings technologiques fermées.",
      icon: Boxes,
      bgImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Logistique & Chaînes de Valeur",
      desc: "Gouvernance des infrastructures de distribution et contrôle stratégique logistique familial.",
      icon: Truck,
      bgImage: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600"
    }
  ];

  const coreServices = [
    {
      id: "srv-1",
      title: "Securité, Éthique & Gouvernance Morale",
      desc: "Définition des chartes morales familiales, pactes d'honneur et clauses d'alignement éthique indispensables avant d'initier toute restructuration juridique.",
      btnText: "En savoir plus",
      theme: "navy", // Navy background, gold text
      icon: ShieldCheck,
      bgImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "srv-2",
      title: "Transmission de Biens Familiaux & Succession",
      desc: "Soutenir la transition fluide des rênes opérationnelles. Arbitrage bienveillant des rôles et mise en confiance des héritiers désignés.",
      btnText: "Consulter la charte",
      theme: "light", // White background, tan accent
      icon: HomeIcon,
      bgImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "srv-3",
      title: "Audits & Diagnostics Immédiats de Lignée",
      desc: "Instruction approfondie du profil familial par Mr PHILIPPE MUMBA PM5 pour évaluer la réceptivité, lever les non-dits historiques et cartographier les risques.",
      btnText: "Demander un audit",
      theme: "navy",
      icon: Search,
      bgImage: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "srv-4",
      title: "Systèmes d'Accompagnement via Chambre Privée",
      desc: "Mise à disposition d'un écosystème hautement confidentiel d'analyse de progression. Saisie mensuelle d'objectifs, dépôt de preuves cryptées et messagerie directe.",
      btnText: "Découvrir la plateforme",
      theme: "light",
      icon: Settings,
      bgImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600"
    }
  ];

  const methodologySteps = [
    {
      num: "01",
      title: "Consultation Éthique",
      desc: "Audition d'orientation préliminaire pour identifier les dynamiques, les valeurs historiques et la vision à long terme.",
      icon: Briefcase
    },
    {
      num: "02",
      title: "Analyse des Écarts",
      desc: "Identification chirurgicale des points de friction cachés, vulnérabilités de gouvernance ou décalages entre successeurs.",
      icon: Search
    },
    {
      num: "03",
      title: "Conception du Système",
      desc: "Élaboration de votre charte de gouvernance sur-mesure d'excellence par Mr PHILIPPE MUMBA PM5 et fixation des indicateurs de progrès.",
      icon: Settings
    },
    {
      num: "04",
      title: "Mise en Œuvre & Autonomie",
      desc: "Activation de votre Chambre Personnelle sécurisée. Dépôt régulier des justificatifs et rapports réels d'avancement pour validation.",
      icon: CheckCircle
    },
    {
      num: "05",
      title: "Évaluation & Revue Mensuelle",
      desc: "Bilan moral de fin de mois dispensé personnellement par Mr PHILIPPE MUMBA PM5 pour arbitrer l'énergie stratégique et acter les réussites.",
      icon: Globe
    }
  ];

  const faqs = [
    {
      q: "Quel est le rôle exact de Mr PHILIPPE MUMBA PM5 ?",
      a: "Mr PHILIPPE MUMBA PM5 agit comme un tiers de confiance ultra-qualifié. Il combine une expertise de rigueur réglementaire avec un sens éthique aiguisé des affaires. Il n'édite pas d'actes légaux : il prépare la conformité réglementaire, la gouvernance de crise et l'excellence décisionnelle de vos instances de direction pour que vos conseillers habituels (avocats d'affaires, auditeurs) opèrent sur un terrain sain."
    },
    {
      q: "Comment est garantie la confidentialité de ma Chambre Personnelle ?",
      a: "Toutes les données, de la déclaration d'objectifs confidentiels jusqu'aux preuves d'accomplissement de nature privée, sont isolées par base d'accès chiffrée. Nous n'utilisons aucun traceur publicitaire et notre infrastructure hautement sécurisée garantit une confidentialité totale et absolue."
    },
    {
      q: "Quelle est la fréquence de révision des indicateurs de progrès ?",
      a: "L'accompagnement repose sur un rythme mensuel structurant. Chaque début de mois, vous déterminez de 1 à 3 objectifs de haute fidélité managériale ou de conformité, et soumettez vos accomplissements réels étayés d'un bilan de progression en fin de mois."
    },
    {
      q: "Est-ce destiné uniquement aux dynasties de grande envergure ?",
      a: "Nous accompagnons des organisations publiques, privées et d'affaires qui possèdent une vision sincère de la conformité et du développement pérenne, qu'il s'agisse de multinationales ou d'entreprises de taille intermédiaire. L'engagement vers l'excellence prévaut sur la stricte métrique financière."
    }
  ];

  return (
    <div className="bg-[#0B0B0B] text-white font-sans min-h-screen">
      {/* Premium Hero Banner (Inspiration: Crowmark Corporate Design) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0B0B0B] via-[#141414] to-[#0B0B0B] text-white py-16 sm:py-24 md:py-32 lg:py-36 border-b border-white/10">
        {/* Abstract Background Artwork overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.06),transparent_60%)]"></div>
        {/* Subtle geometric lines */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Styled after the premium corporate image (Crowmark layout) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="space-y-3">
                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4D06F] leading-tight sm:leading-none"
                >
                  Crowmark Compliance Group
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="font-sans text-base sm:text-lg md:text-xl lg:text-2xl text-[#D4AF37] font-light tracking-wide block pt-1"
                >
                  Conseil Structuré en Conformité & Gouvernance
                </motion.div>
              </div>

              {/* Signature horizontal boundary line matching image */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                className="h-px bg-white/15 w-full my-6 origin-left"
              />

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="max-w-2xl text-xs sm:text-sm md:text-base text-[#F5F5F5] font-light leading-relaxed font-sans"
              >
                Soutenir les organisations publiques, privées et d'affaires à travers la RDC et à l'international sous la direction de Mr PHILIPPE MUMBA PM5.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto"
              >
                <button
                  onClick={onJoinClick}
                  className="w-full sm:w-auto flex items-center justify-center rounded-none bg-[#D4AF37] hover:bg-[#F4D06F] text-[#F5F5F5] px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl cursor-pointer border border-[#D4AF37]"
                >
                  <span>Organiser une Conversation</span>
                </button>
                <button
                  onClick={() => {
                    const sect = document.getElementById('strategic-services');
                    if (sect) sect.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto rounded-none border border-[#F5F5F5] hover:border-[#D4AF37] bg-transparent hover:bg-white/5 px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-[#F5F5F5] transition-all duration-300 cursor-pointer text-center"
                >
                  Découvrir nos services
                </button>
              </motion.div>
            </div>

            {/* Right Column: Premium Visual matching the Crowmark boardroom photo exactly */}
            <div className="lg:col-span-5 w-full flex flex-col justify-center lg:justify-end">
              <div className="relative w-full max-w-[540px] mx-auto lg:mx-0 lg:max-w-none aspect-[1.47] rounded-none border border-white/10 shadow-2xl overflow-hidden bg-[#141414] group">
                <img 
                  src={slideBoardroom} 
                  alt="Crowmark Boardroom Meeting" 
                  className="w-full h-full object-cover filter saturate-[0.85] brightness-[0.80] contrast-[1.05] transition-all duration-700 hover:scale-[1.01]"
                  referrerPolicy="no-referrer"
                />
                {/* Subtle dark luxury gradient overlay on the image edges */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/40 via-transparent to-black/10 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors We Support (Grid of 6 Cards with Elegant Layout) */}
      <section className="py-24 bg-[#0B0B0B] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#D4AF37] tracking-widest uppercase">Expertise Sectorielle</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
              Secteurs Historiquement <span className="text-[#D4AF37] italic">Accompagnés</span>
            </h2>
            <div className="h-0.5 w-16 bg-[#D4AF37] mx-auto mt-2"></div>
            <p className="text-sm font-light text-zinc-400 max-w-xl mx-auto mt-2">
              Notre double culture d'excellence réglementaire et d'ingénierie relationnelle s'applique à des piliers d'excellence majeurs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((sec, idx) => {
              const IconComp = sec.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-[#141414] border border-white/5 rounded p-8 hover:shadow-lg hover:border-[#D4AF37]/35 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden min-h-[220px]"
                >
                  {/* Subtle thematic background image with zoom transition */}
                  <div 
                    className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700 ease-out group-hover:scale-110 opacity-[0.38] saturate-[0.85] pointer-events-none"
                    style={{ backgroundImage: `url(${sec.bgImage})` }}
                  />

                  {/* Dark premium overlay to keep text 100% readable and match the existing colors */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent z-0 group-hover:opacity-75 transition-opacity duration-300" />

                  <div className="space-y-4 relative z-10">
                    <div className="h-12 w-12 rounded bg-white/5 text-[#D4AF37] flex items-center justify-center transition-all duration-300 group-hover:bg-[#D4AF37]/10 group-hover:text-white">
                      <IconComp className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif text-lg font-medium text-white">{sec.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-light">{sec.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Structured Services (Strategic Services in Premium dark) */}
      <section id="strategic-services" className="py-24 bg-[#0B0B0B] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#D4AF37] tracking-widest uppercase">Gamme d'Advisory</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
              Nos Services Fondamentaux de <span className="text-[#D4AF37] italic">Conformité</span>
            </h2>
            <div className="h-0.5 w-16 bg-[#D4AF37] mx-auto mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coreServices.map((srv, idx) => {
              const IconComp = srv.icon;
              return (
                <div 
                  key={idx} 
                  className="rounded-xl p-10 flex flex-col justify-between space-y-8 shadow-2xl transition-all duration-300 hover:shadow-[0_20px_50px_rgba(212,175,55,0.08)] bg-[#141414] border border-white/5 border-t-4 border-t-[#D4AF37] relative overflow-hidden group"
                >
                  {/* Subtle thematic background image with zoom transition */}
                  <div 
                    className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700 ease-out group-hover:scale-105 opacity-[0.38] saturate-[0.85] pointer-events-none"
                    style={{ backgroundImage: `url(${srv.bgImage})` }}
                  />

                  {/* Dark premium overlay to guarantee text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent z-0 group-hover:opacity-75 transition-opacity duration-300" />

                  <div className="space-y-5 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className="h-11 w-11 rounded bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center">
                        <IconComp className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] uppercase font-mono tracking-wider px-3 py-1 bg-white/5 text-zinc-400 rounded-full border border-white/10">
                        Service 0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-medium tracking-tight text-white hover:text-[#D4AF37] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs leading-relaxed font-light text-zinc-300">
                      {srv.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center relative z-10">
                    <button 
                      onClick={onJoinClick}
                      className="text-xs uppercase font-bold tracking-widest inline-flex items-center space-x-2 text-[#D4AF37] hover:text-[#F4D06F] transition-colors cursor-pointer"
                    >
                      <span>{srv.btnText}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Steps/Timeline Methodology Chronology (Structured Timeline layout from references) */}
      <section className="py-24 bg-[#0B0B0B] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#D4AF37] tracking-widest uppercase">Notre Méthode</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
              Le Protocole en <span className="text-[#D4AF37] italic">5 Étapes</span> Structurantes
            </h2>
            <div className="h-0.5 w-16 bg-[#D4AF37] mx-auto mt-2"></div>
            <p className="text-sm font-light text-zinc-400 max-w-md mx-auto">
              Un cycle continu d'audit, de fixation d'objectifs, de preuve de réussite et de bilans de progression mensuels guidés par le cabinet.
            </p>
          </div>

          {/* Timeline visualization matching reference styles */}
          <div className="relative">
            {/* Horizontal Line connector (Visible on large screens) */}
            <div className="hidden lg:block absolute top-[44px] left-[5%] right-[5%] h-0.5 bg-gradient-to-r from-[#D4AF37]/10 via-white/10 to-[#D4AF37]/10 z-0"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
              {methodologySteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <div key={idx} className="flex flex-col items-center text-center space-y-5 px-3 group">
                    {/* Circle marker with step index */}
                    <div className="relative">
                      <div className="h-22 w-22 rounded-full border-2 border-dashed border-[#D4AF37]/30 bg-[#141414] flex items-center justify-center p-2.5 transition-all duration-300 group-hover:scale-105 group-hover:border-solid group-hover:border-[#D4AF37]">
                        <div className="h-full w-full rounded-full bg-black text-[#D4AF37] flex flex-col items-center justify-center text-xs shadow-md border border-[#D4AF37]/20">
                          <span className="font-mono text-[9px] text-[#D4AF37]/70 font-semibold tracking-wider">ÉTAPE</span>
                          <span className="font-serif text-lg font-bold leading-none text-white">{step.num}</span>
                        </div>
                      </div>
                      
                      {/* Floating mini-icon */}
                      <div className="absolute -bottom-1 -right-1 bg-[#D4AF37] text-black p-1.5 rounded-full shadow-sm">
                        <StepIcon className="h-3 w-3" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-serif text-base font-semibold text-white group-hover:text-[#D4AF37] transition-colors">{step.title}</h4>
                      <p className="text-xs text-zinc-400 leading-relaxed font-light px-2">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Cabinet de Montesquieu */}
      <section className="py-24 bg-[#141414] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold text-[#D4AF37] tracking-widest uppercase block">Nos Valeurs Cardinales</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white leading-tight">
              Pourquoi Concocter sa Gouvernance avec <span className="text-[#D4AF37] italic">Mr PHILIPPE MUMBA PM5</span> ?
            </h2>
            <div className="h-0.5 w-16 bg-[#D4AF37]"></div>
            
            <p className="text-sm font-light text-zinc-300 leading-relaxed">
              À l'opposé des méthodes de consulting bureaucratiques et impersonnelles, nous sanctuarisons l'aspect moral et d'honneur de chaque lignée patrimoniale au centre de notre attention numérique.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-3.5">
                <div className="h-5 w-5 rounded bg-[#D4AF37]/25 text-[#D4AF37] flex items-center justify-center mt-0.5">
                  <span className="font-bold text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-white">Confidentialité Absolute Réseau Fermé</h4>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">Accès hyper-authentifié, chiffrement des données de vos objectifs et absence totale d'indexation publique.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <div className="h-5 w-5 rounded bg-[#D4AF37]/25 text-[#D4AF37] flex items-center justify-center mt-0.5">
                  <span className="font-bold text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-white">Bilan Preuves Systématique</h4>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">Validation méticuleuse de vos documents d'accomplissements par le coach avant tout octroi de jalon.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3.5">
                <div className="h-5 w-5 rounded bg-[#D4AF37]/25 text-[#D4AF37] flex items-center justify-center mt-0.5">
                  <span className="font-bold text-xs">✓</span>
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-white">Tableau de Bord Holistique d'Énergie</h4>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">Suivi rigoureux non seulement de vos objectifs d'affaires mais de votre niveau d'énergie physique et mental.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative bg-[#0B0B0B] text-white p-12 rounded-xl space-y-8 border-l-4 border-[#D4AF37] overflow-hidden border border-white/5 shadow-2xl">
            <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
              <Building className="h-80 w-80 transform translate-x-12 translate-y-12 text-[#D4AF37]" />
            </div>

            <div className="relative z-10 space-y-6">
              <h3 className="font-serif text-2xl text-[#D4AF37]">RDC Advisory Hubs</h3>
              <p className="text-xs text-zinc-300 leading-relaxed font-light">
                Nous intervenons sur les pôles économiques, miniers et familiaux clés de la République Démocratique du Congo.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4 text-center">
                <div className="bg-white/5 border border-white/10 rounded-lg p-4 hover:border-[#D4AF37]/40 transition-colors">
                  <span className="font-serif text-[#D4AF37] text-lg font-bold block uppercase">KINSHASA</span>
                  <span className="text-[10px] text-zinc-400 font-mono tracking-wider">Gouvernance & Institutionnel</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-4 hover:border-[#D4AF37]/40 transition-colors">
                  <span className="font-serif text-[#D4AF37] text-lg font-bold block uppercase">LUBUMBASHI</span>
                  <span className="text-[10px] text-zinc-400 font-mono tracking-wider">Fiducie & Secteur Minier</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-4 hover:border-[#D4AF37]/40 transition-colors">
                  <span className="font-serif text-[#D4AF37] text-lg font-bold block uppercase">GOMA</span>
                  <span className="text-[10px] text-zinc-400 font-mono tracking-wider">Asset Protection & Legacy</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg p-4 hover:border-[#D4AF37]/40 transition-colors">
                  <span className="font-serif text-[#D4AF37] text-lg font-bold block uppercase">MATADI</span>
                  <span className="text-[10px] text-zinc-400 font-mono tracking-wider">Infrastructures & Logistique</span>
                </div>
              </div>

              <div className="pt-4 text-center flex items-center justify-center text-xs text-[#D4AF37] gap-2 font-mono tracking-wider">
                <Globe className="h-4 w-4 animate-spin-slow text-[#D4AF37]" />
                <span>Hautes Sphères Opérationnelles — RDC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#0B0B0B] border-b border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold text-[#D4AF37] tracking-widest uppercase">FAQ</span>
            <h2 className="font-serif text-3xl font-normal text-white">
              Questions de nos Bâtisseurs <span className="text-[#D4AF37] italic">de Legacy</span>
            </h2>
            <div className="h-0.5 w-16 bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((f, idx) => (
              <div key={idx} className="bg-[#141414] border border-white/5 rounded-xl overflow-hidden shadow-2xl transition-all duration-300">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-[#1A1A1A] transition-colors cursor-pointer"
                >
                  <span className="font-serif text-sm font-semibold text-white">
                    {f.q}
                  </span>
                  <ChevronDown className={`h-4 w-4 text-[#D4AF37] transition-transform duration-300 ${expandedFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {expandedFaq === idx && (
                  <div className="px-6 pb-6 text-xs text-zinc-300 font-light leading-relaxed border-t border-white/5 pt-4">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Let's Start a Conversation (Contact block from image references) */}
      <section className="bg-gradient-to-b from-[#141414] to-[#0B0B0B] text-white py-20 sm:py-28 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.08),transparent_60%)]"></div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-white">
            Prenons le Temps de <span className="text-[#D4AF37] italic">S'aligner</span>
          </h2>
          <p className="text-zinc-300 max-w-xl mx-auto text-xs sm:text-sm font-light leading-relaxed">
            Nous accueillons volontiers des discussions exploratoires décontractées pour comprendre vos aspirations, formuler les jalons moraux initiaux, et arbitrer notre collaboration confidentielle.
          </p>
          <div className="pt-4">
            <button
               onClick={onJoinClick}
               className="mx-auto flex items-center justify-center space-x-2.5 rounded bg-[#D4AF37] hover:bg-[#F4D06F] text-[#0A111E] px-8 py-4 font-serif text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md cursor-pointer group border border-[#D4AF37]/30"
             >
              <span>Déposer ma demande confidentielle</span>
              <ArrowRight className="h-4 w-4 text-[#0A111E] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
