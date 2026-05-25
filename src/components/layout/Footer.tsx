import React from 'react';
import { ShieldCheck, Mail, Phone, MapPin, Award } from 'lucide-react';
import Logo from '../shared/Logo';

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B] text-gray-300 py-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          
          {/* Column 1: Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center text-left self-start">
              <Logo variant="horizontal" height={80} />
            </div>
            <p className="text-sm text-gray-400 max-w-md mt-4 leading-relaxed font-light">
              Cabinet d'accompagnement confidentiel et d'ingénierie humaine pour dirigeants de holdings familiales, entrepreneurs de croissance, et bâtisseurs d'héritages matériels et moraux.
            </p>
            <div className="flex items-center space-x-2 text-xs text-gray-500 pt-2">
              <ShieldCheck className="h-4 w-4 text-[#C9A84C]" />
              <span>Garantie de confidentialité totale & conformité RGPD (serveurs sécurisés UE)</span>
            </div>
          </div>

          {/* Column 2: Legal links & Pages */}
          <div className="space-y-4">
            <h5 className="font-serif text-sm font-semibold text-white tracking-widest uppercase">
              Cabinet
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-[#C9A84C] transition duration-200">Conseil en Stratégie</a>
              </li>
              <li>
                <a href="#gouvernance" className="hover:text-[#C9A84C] transition duration-200">Gouvernance Familiale</a>
              </li>
              <li>
                <a href="#mentoring" className="hover:text-[#C9A84C] transition duration-200">Accompagnement Holistique</a>
              </li>
              <li>
                <a href="#charter" className="hover:text-[#C9A84C] transition duration-200">Charte Déontologique</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Legal Notes */}
          <div className="space-y-4">
            <h5 className="font-serif text-sm font-semibold text-white tracking-widest uppercase">
              Secrétariat Privé
            </h5>
            <div className="space-y-3 text-xs text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail className="h-3.5 w-3.5 text-[#C9A84C]" />
                <span>pm5.consultingforlegacy@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-3.5 w-3.5 text-[#C9A84C]" />
                <span>+243 810 852 787</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-3.5 w-3.5 text-[#C9A84C]" />
                <span>Boulevard du 30 Juin, Gombe, Kinshasa (RDC)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500">
          <p>© 2026 Crowmark Compliance Group / Mr PHILIPPE MUMBA PM5. Cabinet de Conseil & d'Accompagnement d'Excellence en RDC. Document Confidentiel.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#rgpd" className="hover:text-[#C9A84C]">Charte de Confidentialité RGPD</a>
            <a href="#legal" className="hover:text-[#C9A84C]">Mentions Légales</a>
            <a href="#cgu" className="hover:text-[#C9A84C]">CGU de la Plateforme</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
