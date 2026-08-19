import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Briefcase, Building2, Calendar, FileText, Upload, Award, CheckCircle2, ShieldCheck, Download } from 'lucide-react';
import { DocumentViewerModal } from '../shared/DocumentViewerModal';

export const StudentInternshipView: React.FC = () => {
  const { currentStudent, internships, uploadReport } = useApp();
  const [showConventionModal, setShowConventionModal] = useState(false);

  const [reportFileName, setReportFileName] = useState('Rapport_Stage_PFE_Thomas_Dubois.pdf');
  const [uploadSuccess, setUploadSuccess] = useState(false);

  if (!currentStudent) return null;

  const myInternship = internships.find(i => i.studentId === currentStudent.id);

  if (!myInternship) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400 space-y-3">
        <Briefcase className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
        <h3 className="font-bold text-slate-800 text-lg">Aucun stage actif</h3>
        <p className="text-xs max-w-md mx-auto">
          Dès qu'une entreprise acceptera votre candidature, votre espace de stage sera automatiquement créé ici.
        </p>
      </div>
    );
  }

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    uploadReport(myInternship.id, '#', reportFileName);
    setUploadSuccess(true);
    setTimeout(() => setUploadSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-16 text-xs">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Mon Stage en Cours</h2>
        <p className="text-slate-500 text-xs mt-0.5">Espace central pour consulter votre contrat, déposer vos rapports et voir votre évaluation.</p>
      </div>

      {/* Main Card */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
              Stage {myInternship.status}
            </span>
            <h3 className="font-bold text-slate-900 text-xl mt-2">{myInternship.offerTitle}</h3>
            <p className="text-slate-600 text-xs font-semibold flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-emerald-600" /> {myInternship.companyName}
            </p>
          </div>

          <button
            onClick={() => setShowConventionModal(true)}
            className="px-4 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Voir & Imprimer la Convention PDF
          </button>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
          <div>
            <p className="text-slate-400 text-[10px] uppercase font-bold">Période du Stage</p>
            <p className="font-bold text-slate-900 mt-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-indigo-600" /> Du {myInternship.startDate} au {myInternship.endDate}
            </p>
          </div>
          <div>
            <p className="text-slate-400 text-[10px] uppercase font-bold">Encadrant Entreprise</p>
            <p className="font-bold text-slate-900 mt-1">{myInternship.supervisor}</p>
          </div>
          <div>
            <p className="text-slate-400 text-[10px] uppercase font-bold">Convention de Stage</p>
            <span className="inline-block mt-1 font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full text-[10px]">
              {myInternship.conventionStatus}
            </span>
          </div>
        </div>

        {/* Section 1: Upload Report */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-600" /> Dépôt du Rapport de Stage
          </h4>

          {uploadSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="font-semibold">Rapport de stage déposé avec succès ! Il est désormais consultable par l'entreprise et l'admin.</p>
            </div>
          )}

          <form onSubmit={handleReportSubmit} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Nom du fichier du rapport (.pdf)</label>
              <input
                type="text"
                required
                value={reportFileName}
                onChange={(e) => setReportFileName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 bg-white text-xs"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors shadow-sm flex items-center gap-2"
            >
              <Upload className="w-4 h-4" /> {myInternship.reportUploadedAt ? 'Mettre à jour mon Rapport' : 'Déposer mon Rapport de Stage'}
            </button>

            {myInternship.reportUploadedAt && (
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Dernier dépôt effectué le : <strong>{myInternship.reportUploadedAt}</strong>
              </p>
            )}
          </form>
        </div>

        {/* Section 2: Evaluation */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Award className="w-4 h-4 text-purple-600" /> Évaluation Finale de l'Entreprise
          </h4>

          {myInternship.evaluation ? (
            <div className="bg-purple-50/70 p-6 rounded-2xl border border-purple-100 space-y-4 text-purple-950">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-base">Note Globale Attribuée : {myInternship.evaluation.globalGrade} / 20</p>
                  <p className="text-xs text-purple-700 mt-0.5">Évalué par {myInternship.evaluation.evaluatorName} le {myInternship.evaluation.evaluatedAt}</p>
                </div>
                <div className="bg-purple-600 text-white font-black text-2xl px-4 py-2 rounded-2xl shadow-md">
                  {myInternship.evaluation.globalGrade}/20
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-white/80 p-3 rounded-xl text-center text-xs">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold">Technique</p>
                  <p className="font-extrabold text-purple-900 mt-0.5">{myInternship.evaluation.technicalGrade}/20</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-bold">Soft Skills</p>
                  <p className="font-extrabold text-purple-900 mt-0.5">{myInternship.evaluation.softSkillGrade}/20</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-bold">Assiduité</p>
                  <p className="font-extrabold text-purple-900 mt-0.5">{myInternship.evaluation.punctualityGrade}/20</p>
                </div>
              </div>

              <div className="bg-white/90 p-4 rounded-xl border border-purple-100">
                <p className="font-bold text-purple-900 text-xs mb-1">Appréciation de l'encadrant :</p>
                <p className="text-xs italic text-slate-700">"{myInternship.evaluation.comments}"</p>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 p-6 rounded-2xl text-center text-slate-400">
              L'évaluation finale sera disponible ici une fois complétée par votre maître de stage.
            </div>
          )}
        </div>
      </div>

      {showConventionModal && (
        <DocumentViewerModal
          internship={myInternship}
          onClose={() => setShowConventionModal(false)}
        />
      )}
    </div>
  );
};
