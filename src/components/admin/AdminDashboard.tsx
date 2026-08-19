import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Users, Building2, Briefcase, FileText, CheckCircle2, Clock, 
  AlertTriangle, TrendingUp, ShieldCheck, ArrowUpRight 
} from 'lucide-react';
import { Offer, Company, Internship } from '../../types';

interface AdminDashboardProps {
  onNavigateTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigateTab }) => {
  const { students, companies, offers, applications, internships, updateOfferStatus, validateCompany } = useApp();

  const pendingOffers = offers.filter(o => o.status === 'En attente de validation');
  const pendingCompanies = companies.filter(c => !c.isValidated);
  const activeInternships = internships.filter(i => i.status === 'En cours');
  const completedInternships = internships.filter(i => i.status === 'Terminé');

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 border border-purple-800 shadow-2xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="p-2 bg-purple-500/20 text-purple-300 rounded-xl">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
              Panneau Administrateur EST
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Tableau de Bord Global
          </h1>
          <p className="text-purple-200 text-xs sm:text-sm mt-1 max-w-xl">
            Supervisez les étudiants, validez les comptes entreprises, modérez les offres de stage et suivez l'avancement des stages en cours.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {pendingOffers.length > 0 && (
            <button
              onClick={() => onNavigateTab('admin_offers')}
              className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-lg flex items-center gap-2 animate-bounce"
            >
              <AlertTriangle className="w-4 h-4" /> {pendingOffers.length} Offres à modérer
            </button>
          )}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Étudiants</span>
            <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{students.length}</p>
          <p className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Inscris & Actifs
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Entreprises</span>
            <Building2 className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{companies.length}</p>
          <p className="text-[10px] text-amber-600 font-semibold">
            {pendingCompanies.length} en attente
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Offres Totales</span>
            <Briefcase className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{offers.length}</p>
          <p className="text-[10px] text-purple-600 font-semibold">
            {offers.filter(o => o.status === 'Validée').length} Validées
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Candidatures</span>
            <FileText className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{applications.length}</p>
          <p className="text-[10px] text-slate-500 font-medium">Déposées</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Stages En cours</span>
            <Clock className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{activeInternships.length}</p>
          <p className="text-[10px] text-sky-600 font-semibold">Supervisés</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Stages Terminés</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{completedInternships.length}</p>
          <p className="text-[10px] text-emerald-600 font-semibold">Évalués & Clos</p>
        </div>
      </div>

      {/* Action Center Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-xs">
        {/* Pending Offers List */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" /> Offres en attente de modération ({pendingOffers.length})
            </h3>
            <button
              onClick={() => onNavigateTab('admin_offers')}
              className="text-xs font-semibold text-purple-600 hover:underline flex items-center gap-1"
            >
              Gérer tout <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {pendingOffers.length === 0 ? (
            <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-2xl">
              Toutes les offres soumises ont été modérées !
            </div>
          ) : (
            <div className="space-y-3">
              {pendingOffers.map((offer: Offer) => (
                <div key={offer.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-900">{offer.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{offer.companyName} &bull; {offer.location} &bull; {offer.durationMonths} Mois</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => updateOfferStatus(offer.id, 'Validée')}
                      className="px-3 py-1.5 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors"
                    >
                      Valider
                    </button>
                    <button
                      onClick={() => updateOfferStatus(offer.id, 'Refusée', 'Non conforme au cahier des charges')}
                      className="px-3 py-1.5 bg-rose-100 text-rose-700 font-semibold rounded-xl hover:bg-rose-200 transition-colors"
                    >
                      Refuser
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pending Companies List */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-600" /> Entreprises à valider ({pendingCompanies.length})
            </h3>
            <button
              onClick={() => onNavigateTab('admin_companies')}
              className="text-xs font-semibold text-purple-600 hover:underline flex items-center gap-1"
            >
              Gérer tout <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {pendingCompanies.length === 0 ? (
            <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-2xl">
              Aucune entreprise en attente d'approbation.
            </div>
          ) : (
            <div className="space-y-3">
              {pendingCompanies.map((comp: Company) => (
                <div key={comp.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-900">{comp.name}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{comp.sector} &bull; {comp.city}</p>
                  </div>
                  <button
                    onClick={() => validateCompany(comp.id, true)}
                    className="px-3 py-1.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    Activer Compte
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
