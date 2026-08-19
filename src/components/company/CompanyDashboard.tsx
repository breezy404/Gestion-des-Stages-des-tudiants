import React from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, Plus, FileText, Users, Award, Clock, ArrowRight } from 'lucide-react';
import { Offer, Application, Internship } from '../../types';

interface CompanyDashboardProps {
  onNavigateTab: (tab: string) => void;
}

export const CompanyDashboard: React.FC<CompanyDashboardProps> = ({ onNavigateTab }) => {
  const { currentCompany, offers, applications, internships } = useApp();

  if (!currentCompany) return null;

  const myOffers = offers.filter(o => o.companyId === currentCompany.id);
  const myApplications = applications.filter(a => a.companyId === currentCompany.id);
  const pendingApps = myApplications.filter(a => a.status === 'En attente' || a.status === 'En cours d\'étude');
  const myInterns = internships.filter(i => i.companyId === currentCompany.id);
  const activeInterns = myInterns.filter(i => i.status === 'En cours');

  return (
    <div className="space-y-8 pb-16">
      {/* Company Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 border border-blue-800 shadow-2xl flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentCompany.logoUrl || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=250'}
            alt={currentCompany.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-blue-500/20 text-blue-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-blue-400/30">
                Espace Recruteur Entreprise
              </span>
              {currentCompany.isValidated ? (
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Compte Validé
                </span>
              ) : (
                <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  En attente validation admin
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{currentCompany.name}</h1>
            <p className="text-blue-200 text-xs mt-0.5">{currentCompany.sector} &bull; {currentCompany.city}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab('company_offers')}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-2xl transition-all shadow-lg flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Publier une Nouvelle Offre
          </button>
        </div>
      </div>

      {/* Stats Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Mes Offres</span>
            <Building2 className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{myOffers.length}</p>
          <p className="text-[10px] text-blue-600 font-semibold">
            {myOffers.filter(o => o.status === 'Validée').length} Publiées
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Candidatures</span>
            <FileText className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{myApplications.length}</p>
          <p className="text-[10px] text-amber-600 font-semibold">
            {pendingApps.length} à traiter
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Stagiaires Actifs</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{activeInterns.length}</p>
          <p className="text-[10px] text-emerald-600 font-semibold">En entreprise</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Évaluations à Faire</span>
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">
            {activeInterns.filter(i => !i.evaluation).length}
          </p>
          <p className="text-[10px] text-purple-600 font-semibold">Fin de stage</p>
        </div>
      </div>

      {/* Pending Applications Review Quick Access */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 text-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600" /> Candidatures Récentes à Étudier ({pendingApps.length})
          </h3>
          <button
            onClick={() => onNavigateTab('company_applications')}
            className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
          >
            Voir toutes les candidatures &rarr;
          </button>
        </div>

        {pendingApps.length === 0 ? (
          <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-2xl">
            Toutes les candidatures reçues ont été traitées !
          </div>
        ) : (
          <div className="space-y-3">
            {pendingApps.map((app: Application) => (
              <div key={app.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-slate-900">{app.studentName}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Offre: "{app.offerTitle}" &bull; Déposée le {app.appliedAt}</p>
                </div>
                <button
                  onClick={() => onNavigateTab('company_applications')}
                  className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Examiner Candidat
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
