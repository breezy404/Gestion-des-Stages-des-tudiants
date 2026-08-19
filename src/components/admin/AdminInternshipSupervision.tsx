import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { GraduationCap, Building2, Calendar, FileText, CheckCircle2, Clock, Eye, Download, Award } from 'lucide-react';
import { Internship } from '../../types';
import { DocumentViewerModal } from '../shared/DocumentViewerModal';

export const AdminInternshipSupervision: React.FC = () => {
  const { internships, updateInternshipStatus } = useApp();
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Supervision des Stages</h2>
        <p className="text-slate-500 text-xs mt-0.5">Suivez l'avancement des stages en cours, les conventions signées et les évaluations finales.</p>
      </div>

      <div className="space-y-4 text-xs">
        {internships.map((stg: Internship) => (
          <div key={stg.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                    stg.status === 'En cours' ? 'bg-sky-100 text-sky-800' :
                    stg.status === 'Terminé' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    Statut: {stg.status}
                  </span>
                  <span className="text-[10px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                    Convention: {stg.conventionStatus}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-base">{stg.offerTitle}</h3>
                <p className="text-slate-500 text-xs mt-0.5 flex items-center gap-3">
                  <span><strong>Étudiant:</strong> {stg.studentName}</span>
                  <span>&bull;</span>
                  <span><strong>Entreprise:</strong> {stg.companyName}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedInternship(stg)}
                  className="px-3.5 py-2 bg-indigo-50 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-4 h-4" /> Générer / Imprimer Convention
                </button>

                {stg.status === 'En cours' && (
                  <button
                    onClick={() => updateInternshipStatus(stg.id, 'Terminé')}
                    className="px-3.5 py-2 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Clôturer Stage
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-[11px]">
              <div><span className="text-slate-400 font-semibold">Du :</span> {stg.startDate}</div>
              <div><span className="text-slate-400 font-semibold">Au :</span> {stg.endDate}</div>
              <div><span className="text-slate-400 font-semibold">Encadrant :</span> {stg.supervisor}</div>
              <div><span className="text-slate-400 font-semibold">Rapport :</span> {stg.reportUploadedAt ? `Déposé le ${stg.reportUploadedAt}` : 'Non déposé'}</div>
            </div>

            {/* Evaluation block preview if completed */}
            {stg.evaluation && (
              <div className="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-100 flex items-center justify-between text-xs text-emerald-900">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-bold">Évaluation finale effectuée par {stg.evaluation.evaluatorName}</p>
                    <p className="text-[11px] text-emerald-700 mt-0.5">"{stg.evaluation.comments}"</p>
                  </div>
                </div>
                <div className="text-right font-black text-lg text-emerald-700">
                  {stg.evaluation.globalGrade} / 20
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedInternship && (
        <DocumentViewerModal
          internship={selectedInternship}
          onClose={() => setSelectedInternship(null)}
        />
      )}
    </div>
  );
};
