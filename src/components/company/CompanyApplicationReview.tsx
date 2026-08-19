import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, CheckCircle2, XCircle, Clock, Mail, Phone, User, ExternalLink } from 'lucide-react';
import { Application } from '../../types';

export const CompanyApplicationReview: React.FC = () => {
  const { currentCompany, applications, updateApplicationStatus } = useApp();
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  if (!currentCompany) return null;

  const myApplications = applications.filter(a => a.companyId === currentCompany.id);

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Gestion des Candidatures</h2>
        <p className="text-slate-500 text-xs mt-0.5">Examinez le profil des candidats, consultez leurs CV et traitez leurs demandes.</p>
      </div>

      <div className="space-y-4 text-xs">
        {myApplications.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400 space-y-3">
            <FileText className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
            <p className="font-semibold text-slate-700">Aucune candidature reçue pour le moment.</p>
          </div>
        ) : (
          myApplications.map((app: Application) => (
            <div key={app.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      app.status === 'Acceptée' ? 'bg-emerald-100 text-emerald-800' :
                      app.status === 'En attente' ? 'bg-amber-100 text-amber-800' :
                      app.status === 'En cours d\'étude' ? 'bg-blue-100 text-blue-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {app.status}
                    </span>
                    <span className="text-[10px] text-slate-400">Déposée le {app.appliedAt}</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base">{app.studentName}</h3>
                  <p className="text-slate-500 text-xs font-medium">Offre : "{app.offerTitle}"</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedApp(app)}
                    className="px-3.5 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors flex items-center gap-1"
                  >
                    <ExternalLink className="w-4 h-4" /> Voir Dossier Candidat
                  </button>

                  {app.status !== 'Acceptée' && (
                    <button
                      onClick={() => updateApplicationStatus(app.id, 'Acceptée')}
                      className="px-3.5 py-2 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Accepter Candidat
                    </button>
                  )}

                  {app.status !== 'Refusée' && (
                    <button
                      onClick={() => updateApplicationStatus(app.id, 'Refusée')}
                      className="px-3.5 py-2 bg-rose-50 text-rose-700 font-semibold rounded-xl hover:bg-rose-100 transition-colors flex items-center gap-1"
                    >
                      <XCircle className="w-4 h-4" /> Refuser
                    </button>
                  )}
                </div>
              </div>

              {/* Cover letter snippet */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-600 whitespace-pre-line text-xs">
                <p className="font-bold text-slate-900 text-[11px] mb-1">Lettre de motivation :</p>
                {app.coverLetter}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Application Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6 text-xs border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">{selectedApp.studentName}</h3>
                <p className="text-slate-500 text-xs">Candidat pour "{selectedApp.offerTitle}"</p>
              </div>
              <button onClick={() => setSelectedApp(null)} className="font-bold text-slate-400 hover:text-slate-600 text-lg">
                ✕
              </button>
            </div>

            <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-blue-600" /> {selectedApp.studentEmail}</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-blue-600" /> {selectedApp.studentPhone}</p>
              <p className="flex items-center gap-2"><FileText className="w-4 h-4 text-blue-600" /> CV Rattaché : <strong>{selectedApp.cvUrl}</strong></p>
            </div>

            <div>
              <p className="font-bold text-slate-900 mb-1">Lettre de motivation intégrale :</p>
              <div className="bg-slate-50 p-4 rounded-2xl text-slate-700 whitespace-pre-line border border-slate-100 max-h-48 overflow-y-auto">
                {selectedApp.coverLetter}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
