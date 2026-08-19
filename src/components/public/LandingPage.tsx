import React from 'react';
import { 
  Search, Building2, ArrowRight, Sparkles 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Offer } from '../../types';

interface LandingPageProps {
  onNavigateOffers: () => void;
  onSelectOffer: (offer: Offer) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigateOffers,
  onSelectOffer,
  onOpenAuth
}) => {
  const { offers, companies, students, internships } = useApp();

  const validatedOffers = offers.filter((o: Offer) => o.status === 'Validée');

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white rounded-3xl p-8 sm:p-14 border border-slate-800 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Platforme Centrale Officielle EST
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Simplifiez, Centralisez & Suivez vos{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
              Stages Étudiants
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Du dépôt d'offre par l'entreprise jusqu'à l'évaluation finale et la génération automatique des conventions : une expérience fluide pour Étudiants, Entreprises et l'Administration.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onNavigateOffers}
              className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-2xl transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2"
            >
              <Search className="w-4 h-4" /> Explorer les Offres ({validatedOffers.length})
            </button>

            <button
              onClick={() => onOpenAuth('register')}
              className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-2xl border border-slate-700 transition-all flex items-center gap-2"
            >
              Créer un Compte <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Stat Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-800/80 text-xs">
          <div className="bg-slate-800/50 backdrop-blur p-4 rounded-2xl border border-slate-700/50">
            <p className="text-slate-400 text-[11px]">Offres Actives</p>
            <p className="text-2xl font-black text-white mt-1">{validatedOffers.length}</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur p-4 rounded-2xl border border-slate-700/50">
            <p className="text-slate-400 text-[11px]">Entreprises Partenaires</p>
            <p className="text-2xl font-black text-blue-400 mt-1">{companies.length}</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur p-4 rounded-2xl border border-slate-700/50">
            <p className="text-slate-400 text-[11px]">Étudiants Inscrits</p>
            <p className="text-2xl font-black text-emerald-400 mt-1">{students.length}</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur p-4 rounded-2xl border border-slate-700/50">
            <p className="text-slate-400 text-[11px]">Stages Validés</p>
            <p className="text-2xl font-black text-purple-400 mt-1">{internships.length}</p>
          </div>
        </div>
      </section>

      {/* Featured Offers */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Dernières Offres Valides</h2>
            <p className="text-slate-500 text-xs mt-1">Découvrez les opportunités de stage récents auprès de nos entreprises partenaires.</p>
          </div>
          <button
            onClick={onNavigateOffers}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            Voir tout &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {validatedOffers.slice(0, 3).map((offer: Offer) => (
            <div
              key={offer.id}
              onClick={() => onSelectOffer(offer)}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-100">
                    {offer.stageType}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">{offer.location}</span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors text-base">
                    {offer.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-indigo-500" /> {offer.companyName}
                  </p>
                </div>

                <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                  {offer.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {offer.skills.map((skill, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2.5 py-0.5 rounded-lg">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">{offer.durationMonths} Mois</span>
                <span className="text-indigo-600 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Candidater <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Complete Internship Lifecycle Workflow */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest">Processus Intégré</span>
          <h2 className="text-2xl sm:text-3xl font-black">Gestion du Cycle Complet d'un Stage</h2>
          <p className="text-slate-400 text-xs">Un suivi clair à chaque étape pour les 3 acteurs.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4 text-xs">
          {[
            { step: '01', title: 'Création d\'Offre', desc: 'L\'entreprise soumet l\'offre de stage.' },
            { step: '02', title: 'Validation Admin', desc: 'L\'administration modère et valide l\'offre.' },
            { step: '03', title: 'Publication', desc: 'L\'offre est visible pour les étudiants.' },
            { step: '04', title: 'Candidature', desc: 'L\'étudiant dépose son CV et sa lettre.' },
            { step: '05', title: 'Étude Recruteur', desc: 'L\'entreprise examine les candidats.' },
            { step: '06', title: 'Acceptation', desc: 'Sélection et acceptation du stagiaire.' },
            { step: '07', title: 'Création du Stage', desc: 'Le contrat de stage est généré.' },
            { step: '08', title: 'Déroulement', desc: 'Suivi de la période de stage en entreprise.' },
            { step: '09', title: 'Dépôt du Rapport', desc: 'L\'étudiant dépose son rapport final.' },
            { step: '10', title: 'Évaluation', desc: 'L\'entreprise attribue les notes et appréciations.' },
            { step: '11', title: 'Clôture Officielle', desc: 'Le stage est validé et archivé.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60 hover:border-indigo-500/50 transition-colors">
              <span className="text-indigo-400 font-mono font-bold text-xs bg-indigo-500/10 px-2 py-0.5 rounded">
                Étape {item.step}
              </span>
              <h4 className="font-bold text-white text-sm mt-2">{item.title}</h4>
              <p className="text-slate-400 text-[11px] mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
