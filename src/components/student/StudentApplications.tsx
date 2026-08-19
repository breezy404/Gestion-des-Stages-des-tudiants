import React from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, CheckCircle2, XCircle, Clock, Building2, ArrowRight } from 'lucide-react';
import { Application } from '../../types';

interface StudentApplicationsProps {
  onNavigateTab: (tab: string) => void;
}

export const StudentApplications: React.FC<StudentApplicationsProps> = ({ onNavigateTab }) => {
  const { currentStudent, applications } = useApp();

  if (!currentStudent) return null;

  const myApps = applications.filter(a => a.studentId === currentStudent.id);

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Mes Candidatures</h2>
        <p className="text-slate-500 text-xs mt-0.5">Suivez en direct le statut de vos demandes de stage auprès des entreprises.</p>
      </div>

      <div className="space-y-4 text-xs">
        {myApps.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400 space-y-3">
            <FileText className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
            <p className="font-semibold text-slate-700">Vous n'avez pas encore postulé à une offre.</p>
            <button
              onClick={() => onNavigateTab('offers')}
              className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-xl text-xs hover:bg-indigo-700 transition-colors inline-block"
            >
              Parcourir les offres de stage
            </button>
          </div>
        ) : (
          myApps.map((app: Application) => (
            <div key={app.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full inline-block mb-1.5 ${
                    app.status === 'Acceptée' ? 'bg-emerald-100 text-emerald-800' :
                    app.status === 'En attente' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {app.status}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base">{app.offerTitle}</h3>
                  <p className="text-slate-500 text-xs flex items-center gap-1.5 mt-0.5">
                    <Building2 className="w-3.5 h-3.5 text-indigo-600" /> {app.companyName} &bull; Déposée le {app.appliedAt}
                  </p>
                </div>

                {app.status === 'Acceptée' && (
                  <button
                    onClick={() => onNavigateTab('student_internship')}
                    className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    Voir mon stage <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Status Timeline */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <p className="text-[11px] font-bold text-slate-700">Parcours de la candidature :</p>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> 1. Soumise
                  </span>
                  <span className="text-slate-300">&rarr;</span>
                  <span className={`flex items-center gap-1 font-semibold ${
                    app.status === 'En cours d\'étude' || app.status === 'Acceptée' ? 'text-emerald-600' : 'text-slate-400'
                  }`}>
                    <Clock className="w-3.5 h-3.5" /> 2. En examen
                  </span>
                  <span className="text-slate-300">&rarr;</span>
                  <span className={`flex items-center gap-1 font-semibold ${
                    app.status === 'Acceptée' ? 'text-emerald-600' : app.status === 'Refusée' ? 'text-rose-600' : 'text-slate-400'
                  }`}>
                    3. Décision ({app.status})
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
