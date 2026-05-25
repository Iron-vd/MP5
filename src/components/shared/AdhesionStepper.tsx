import React, { useState } from 'react';
import { useAppState } from './StateContext';
import { Check, ClipboardList, Shield, User, ArrowRight, ArrowLeft, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StepperProps {
  onSuccess: () => void;
  onNavigateHome: () => void;
}

export default function AdhesionStepper({ onSuccess, onNavigateHome }: StepperProps) {
  const { submitAdhesionRequest } = useAppState();
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    pays: 'RDC',
    profession: '',
    motivations: '',
    objectifsDeclares: '',
    acceptTerms: false,
    captchaAnswer: '',
    captchaInput: '',
  });

  // Simple Captcha Generation
  const [captchaValue] = useState(() => {
    const num1 = Math.floor(Math.random() * 5) + 3;
    const num2 = Math.floor(Math.random() * 5) + 2;
    return { q: `Combien font ${num1} + ${num2} ?`, a: `${num1 + num2}` };
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est obligatoire";
      if (!formData.nom.trim()) newErrors.nom = "Le nom est obligatoire";
      if (!formData.email.trim()) {
        newErrors.email = "L'adresse email est requise";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "L'adresse email n'est pas valide (ex: nom@domaine.com)";
      }
      if (!formData.profession.trim()) newErrors.profession = "La profession / fonction est obligatoire";
    } else if (step === 2) {
      if (!formData.motivations.trim()) newErrors.motivations = "Vos motivations sont obligatoires";
      if (formData.motivations.trim().length < 20) newErrors.motivations = "Veuillez détailler vos ambitions stratégiques (minimum 20 caractères)";
      if (!formData.objectifsDeclares.trim()) newErrors.objectifsDeclares = "Vos objectifs de haut niveau sont requis";
    } else if (step === 3) {
      if (!formData.acceptTerms) newErrors.acceptTerms = "Vous devez accepter les conditions d'utilisation et de confidentialité";
      if (formData.captchaInput !== captchaValue.a) {
        newErrors.captchaInput = `Réponse de sécurité incorrecte`;
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep()) {
      submitAdhesionRequest({
        prenomNom: `${formData.prenom} ${formData.nom}`,
        email: formData.email,
        telephone: formData.telephone,
        pays: formData.pays,
        profession: formData.profession,
        motivations: formData.motivations,
        objectifsDeclares: formData.objectifsDeclares,
      });
      setStep(4);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear errors as user typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const stepsInfo = [
    { title: "Identité d'Excellence", icon: User },
    { title: "Souveraineté & Intentions", icon: ClipboardList },
    { title: "Engagement & Sécurité", icon: Shield },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="overflow-hidden rounded-lg bg-white shadow-2xl border border-gray-100 transition-luxury">
        
        {/* Banner/Header */}
        <div className="bg-[#1B3A6B] p-8 text-center text-white border-b-2 border-[#C9A84C]">
          <h2 className="font-serif text-2xl font-bold tracking-tight md:text-3xl text-white">
            Demande d'Adhésion au Cercle
          </h2>
          <p className="font-serif text-xs italic tracking-widest text-[#C9A84C] mt-2 font-medium">
            Entrée rigoureusement cryptée & confidentielle
          </p>
        </div>

        {/* Stepper Progress Bar */}
        {step <= 3 && (
          <div className="border-b border-[#F3EFE9] bg-[#FAF8F5] px-6 py-4">
            <div className="flex items-center justify-between">
              {stepsInfo.map((s, index) => {
                const StepIcon = s.icon;
                const isCompleted = step > index + 1;
                const isActive = step === index + 1;
                return (
                  <div key={index} className="flex flex-1 items-center last:flex-none">
                    <div className="flex items-center space-x-2">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold font-serif transition-luxury ${
                          isCompleted
                            ? 'bg-[#C9A84C] text-[#1B3A6B] ring-2 ring-[#C9A84C]/50'
                            : isActive
                            ? 'bg-[#1B3A6B] text-white ring-4 ring-[#1B3A6B]/20'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {isCompleted ? <Check className="h-5 w-5" /> : index + 1}
                      </div>
                      <span
                        className={`hidden lg:inline text-xs font-medium tracking-wide ${
                          isActive ? 'text-[#1B3A6B] font-bold' : isCompleted ? 'text-gray-900' : 'text-gray-400'
                        }`}
                      >
                        {s.title}
                      </span>
                    </div>
                    {index < stepsInfo.length - 1 && (
                      <div
                        className={`mx-4 h-[2px] flex-1 transition-luxury ${
                          isCompleted ? 'bg-[#C9A84C]' : 'bg-gray-200'
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            
            {/* Active mobile title */}
            <div className="lg:hidden mt-2 text-center text-[11px] font-bold text-[#1B3A6B] uppercase tracking-wide">
              {stepsInfo[step - 1]?.title}
            </div>
          </div>
        )}

        {/* Stepper Content */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              
              {/* Step 1: Personal Info */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="prenom" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        Prénom
                      </label>
                      <input
                        id="prenom"
                        type="text"
                        name="prenom"
                        value={formData.prenom}
                        onChange={handleInputChange}
                        className={`mt-1.5 block w-full rounded border px-3 py-2 text-sm shadow-sm transition-luxury focus:outline-none focus:ring-1 ${
                          errors.prenom ? 'border-red-400 focus:ring-red-400' : 'border-[#F3EFE9] focus:border-[#C9A84C] focus:ring-[#C9A84C]'
                        }`}
                        placeholder="Jean"
                      />
                      {errors.prenom && <p className="mt-1 text-xs text-red-500">{errors.prenom}</p>}
                    </div>
                    <div>
                      <label htmlFor="nom" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        Nom
                      </label>
                      <input
                        id="nom"
                        type="text"
                        name="nom"
                        value={formData.nom}
                        onChange={handleInputChange}
                        className={`mt-1.5 block w-full rounded border px-3 py-2 text-sm shadow-sm transition-luxury focus:outline-none focus:ring-1 ${
                          errors.nom ? 'border-red-400 focus:ring-red-400' : 'border-[#F3EFE9] focus:border-[#C9A84C] focus:ring-[#C9A84C]'
                        }`}
                        placeholder="Valois"
                      />
                      {errors.nom && <p className="mt-1 text-xs text-red-500">{errors.nom}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                      Adresse Email Confidentielle
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`mt-1.5 block w-full rounded border px-3 py-2 text-sm shadow-sm transition-luxury focus:outline-none focus:ring-1 ${
                        errors.email ? 'border-red-400 focus:ring-red-400' : 'border-[#F3EFE9] focus:border-[#C9A84C] focus:ring-[#C9A84C]'
                      }`}
                      placeholder="votre-adresse@secret.com"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="telephone" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        Téléphone Direct (Chiffré Signal apprécié)
                      </label>
                      <input
                        id="telephone"
                        type="text"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleInputChange}
                        className="mt-1.5 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-sm shadow-sm transition-luxury focus:border-[#C9A84C] focus:outline-none focus:ring-1 focus:ring-[#C9A84C]"
                        placeholder="+243 810 852 787"
                      />
                    </div>
                    <div>
                      <label htmlFor="pays" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                        Pays d'Activité Majeure
                      </label>
                      <select
                        id="pays"
                        name="pays"
                        value={formData.pays}
                        onChange={handleInputChange}
                        className="mt-1.5 block w-full rounded border border-[#F3EFE9] px-3 py-2 text-sm shadow-sm transition-luxury focus:border-[#C9A84C] focus:outline-none focus:ring-1 focus:ring-[#C9A84C]"
                      >
                        <option value="RDC">RDC (République Démocratique du Congo)</option>
                        <option value="Congo-Brazzaville">Congo-Brazzaville</option>
                        <option value="Angola">Angola</option>
                        <option value="Rwanda">Rwanda</option>
                        <option value="Burundi">Burundi</option>
                        <option value="Zambie">Zambie</option>
                        <option value="Ouganda">Ouganda</option>
                        <option value="Tanzanie">Tanzanie</option>
                        <option value="Gabon">Gabon</option>
                        <option value="Sénégal">Sénégal</option>
                        <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="profession" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                      Profession / Fonction de Souveraineté
                    </label>
                    <input
                      id="profession"
                      type="text"
                      name="profession"
                      value={formData.profession}
                      onChange={handleInputChange}
                      className={`mt-1.5 block w-full rounded border px-3 py-2 text-sm shadow-sm transition-luxury focus:outline-none focus:ring-1 ${
                        errors.profession ? 'border-red-400 focus:ring-red-400' : 'border-[#F3EFE9] focus:border-[#C9A84C] focus:ring-[#C9A84C]'
                      }`}
                      placeholder="Chef d'entreprise, Héritier Holding, Philanthrope..."
                    />
                    {errors.profession && <p className="mt-1 text-xs text-red-500">{errors.profession}</p>}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Motivations & Objectives */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div>
                    <label htmlFor="motivations" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                      Motivations (Qu'attendez-vous d'un accompagnement en Legacy ?)
                    </label>
                    <textarea
                      id="motivations"
                      name="motivations"
                      value={formData.motivations}
                      onChange={handleInputChange}
                      rows={4}
                      className={`mt-1.5 block w-full rounded border px-3 py-2 text-sm shadow-sm transition-luxury focus:outline-none focus:ring-1 ${
                        errors.motivations ? 'border-red-400 focus:ring-red-400' : 'border-[#F3EFE9] focus:border-[#C9A84C] focus:ring-[#C9A84C]'
                      }`}
                      placeholder="Racontez-nous brièvement votre parcours et pourquoi la transition, l'alignement familial ou l'excellence de leadership est capital pour vous en ce moment..."
                    />
                    {errors.motivations ? (
                      <p className="mt-1 text-xs text-red-500">{errors.motivations}</p>
                    ) : (
                      <p className="mt-1 text-[11px] text-gray-400">Précisez vos aspirations éthiques & patrimoniales (min 20 caractères).</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="objectifsDeclares" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                      Vos 2 ou 3 Objectifs Prioritaires à Court Terme
                    </label>
                    <textarea
                      id="objectifsDeclares"
                      name="objectifsDeclares"
                      value={formData.objectifsDeclares}
                      onChange={handleInputChange}
                      rows={3}
                      className={`mt-1.5 block w-full rounded border px-3 py-2 text-sm shadow-sm transition-luxury focus:outline-none focus:ring-1 ${
                        errors.objectifsDeclares ? 'border-red-400 focus:ring-red-400' : 'border-[#F3EFE9] focus:border-[#C9A84C] focus:ring-[#C9A84C]'
                      }`}
                      placeholder="1. Structurer la charte familiale&#10;2. Préparer mon dauphin&#10;3. Libérer du temps créatif..."
                    />
                    {errors.objectifsDeclares && <p className="mt-1 text-xs text-red-500">{errors.objectifsDeclares}</p>}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Confirmation and Conditions */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="rounded border border-[#F3EFE9] bg-[#FAF8F5] p-5 space-y-3">
                    <h4 className="font-serif text-sm font-semibold text-[#1B3A6B]">
                      Charte d'Accompagnement & Secret des Affaires
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      En soumettant cette demande, vous reconnaissez que les échanges au sein du Cercle relèvent de la confidentialité absolue. Les membres s'engagent à respecter l'anonymat réciproque de leurs confrères et de leurs situations personnelles.
                    </p>
                    <div className="flex items-start space-x-2 pt-2">
                      <input
                        id="acceptTerms"
                        type="checkbox"
                        name="acceptTerms"
                        checked={formData.acceptTerms}
                        onChange={handleInputChange}
                        className="mt-1 text-[#1B3A6B] h-4 w-4 rounded border-gray-300 focus:ring-[#C9A84C]"
                      />
                      <label htmlFor="acceptTerms" className="text-xs text-gray-700 cursor-pointer font-medium leading-tight">
                        J'accepte sans réserve les conditions d'utilisation, la politique de sécurité et le protocole de stricte confidentialité du Cabinet.
                      </label>
                    </div>
                    {errors.acceptTerms && <p className="mt-1 text-xs text-red-500">{errors.acceptTerms}</p>}
                  </div>

                  {/* Anti-spam validation */}
                  <div className="rounded border border-gray-200 bg-white p-4 space-y-2">
                    <label htmlFor="captchaInput" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                      Vigilance de Sécurité (Protection Anti-Robot)
                    </label>
                    <p className="text-xs text-gray-600 italic">{captchaValue.q}</p>
                    <input
                      id="captchaInput"
                      type="text"
                      name="captchaInput"
                      value={formData.captchaInput}
                      onChange={handleInputChange}
                      className={`mt-1.5 block w-32 rounded border px-3 py-1.5 text-sm shadow-sm transition-luxury ${
                        errors.captchaInput ? 'border-red-400' : 'border-[#F3EFE9] focus:border-[#C9A84C]'
                      }`}
                      placeholder="Réponse"
                    />
                    {errors.captchaInput && <p className="mt-1 text-xs text-red-500">{errors.captchaInput}</p>}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Success Message */}
              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-6"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow">
                    <Check className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-gray-900 md:text-2xl">
                      Demande Enregistrée avec Succès
                    </h3>
                    <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                      Votre demande confidentielle a été transmise directement au secrétaire privé de <strong>Mr PHILIPPE MUMBA PM5</strong>. Un accusé de réception vous a été automatiquement renvoyé par email.
                    </p>
                  </div>
                  
                  <div className="rounded border border-amber-200 bg-amber-50/50 p-4 max-w-md mx-auto">
                    <p className="font-serif text-xs italic text-amber-900 font-medium">
                      Information : Délai de réponse sous 48 heures ouvrées après instruction de votre dossier de motivations.
                    </p>
                  </div>

                  {/* Simulator helpful instruction */}
                  <div className="rounded-lg bg-slate-100 p-4 text-xs text-slate-700 max-w-md mx-auto border border-dashed border-slate-300">
                    <p className="font-semibold text-[#1B3A6B] uppercase tracking-wide text-[10px] mb-1">💻 Notes du Simulateur :</p>
                    <p>Pour approuver cette candidature instantanément, ouvrez le sélecteur <strong className="text-amber-800">"Simulateur"</strong> en haut à droite, basculez sur <strong className="text-amber-800">"Coach"</strong>, puis rendez-vous dans les demandes d'adhésion pour la valider !</p>
                  </div>

                  <div className="flex justify-center space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={onSuccess}
                      className="rounded bg-[#1B3A6B] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#12284C] transition-luxury"
                    >
                      Aller au Simulateur d'Adhésions (Bord Admin)
                    </button>
                    <button
                      type="button"
                      onClick={onNavigateHome}
                      className="rounded border border-[#F3EFE9] text-gray-600 px-5 py-2.5 text-xs font-medium hover:bg-gray-50 transition-luxury"
                    >
                      Retourner à l'Accueil
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

            {/* Navigation buttons */}
            {step <= 3 && (
              <div className="flex justify-between items-center border-t border-gray-100 pt-6 mt-8">
                <button
                  type="button"
                  onClick={step === 1 ? onNavigateHome : handleBack}
                  className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-gray-950 transition-luxury"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{step === 1 ? 'Quitter' : 'Précédent'}</span>
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center space-x-1.5 rounded bg-[#1B3A6B] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#12284C] transition-luxury"
                  >
                    <span>Suivant</span>
                    <ArrowRight className="h-4 w-4 text-[#C9A84C]" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex items-center space-x-1.5 rounded bg-[#C9A84C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1B3A6B] hover:bg-[#b3923b] transition-luxury shadow"
                  >
                    <span>Soumettre</span>
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
          </form>
        </div>

      </div>
    </div>
  );
}
