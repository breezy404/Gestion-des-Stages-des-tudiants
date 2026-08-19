import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Award, FileText, CheckCircle2, Star, Calendar, UserCheck, X } from 'lucide-react';
import { Internship } from '../../types';

export const CompanyInternsManager: React.FC = () => {
  const { currentCompany, internships, submitEvaluation } = useApp();
  const [evaluatingInternship, setEvaluatingInternship] = useState<Internship | null>(null);

  // Form state
  const [globalGrade, setGlobalGrade] = useState(17);
  const [technicalGrade, setTechnicalGrade] = useState(18);
  const [softSkillGrade, setSoftSkillGrade] = useState(16);
  const [punctualityGrade, setPunctualityGrade] = useState(17);
  const [comments, setComments] = useState('Excellent travail durant ce stage. Étudiant autonome et réactif.');
  const [evaluatorName, setEvaluatorName] = useState(currentCompany?.contactPerson || 'Responsable de Stage');

  if (!currentCompany) return null;

  const myInterns = internships.filter(i => i.companyId === currentCompany.id);

  const handleSubmitEvaluation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evaluatingInternship) return;

    submitEvaluation(evaluatingInternship.id, {
      studentId: evaluatingInternship.studentId,
      companyId: currentCompany.id,
      globalGrade: Number(globalGrade),
      technicalGrade: Number(technicalGrade),
      softSkillGrade: Number(softSkillGrade),
      punctualityGrade: Number(punctualityGrade),
      comments,
      evaluatorName
    });

    setEvaluatingInternship(null);
  };

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Suivi des Stagiaires & Évaluations</h2>
        <p className="text-slate-500 text-xs mt-0.5">Suivez vos stagiaires en poste, consultez leurs rapports et effectuez leur évaluation finale.</p>
      </div>

      <div className="space-y-4 text-xs">
        {myInterns.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400 space-y-3">
            <Users className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
            <p className="font-semibold text-slate-700">Aucun stagiaire enregistré actuellement.</p>
          </div>
        ) : (
          myInterns.map((stg: Internship) => (
            <div key={stg.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      stg.status === 'Terminé' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'
                    }`}>
                      {stg.status}
                    </span>
                    <span className="text-[10px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                      Convention: {stg.conventionStatus}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base">{stg.studentName}</h3>
                  <p className="text-slate-500 text-xs font-medium">{stg.offerTitle}</p>
                </div>

                <div className="flex items-center gap-2">
                  {!stg.evaluation ? (
                    <button
                      onClick={() => setEvaluatingInternship(stg)}
                      className="px-4 py-2 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors flex items-center gap-1.5 shadow-md"
                    >
                      <Award className="w-4 h-4" /> Effectuer l'Évaluation Finale
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Évalué ({stg.evaluation.globalGrade}/20)
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-[11px]">
                <div><span className="text-slate-400 font-semibold">Du :</span> {stg.startDate}</div>
                <div><span className="text-slate-400 font-semibold">Au :</span> {stg.endDate}</div>
                <div><span className="text-slate-400 font-semibold">Encadrant :</span> {stg.supervisor}</div>
                <div><span className="text-slate-400 font-semibold">Rapport Étudiant :</span> {stg.reportUploadedAt ? 'Déposé' : 'En attente'}</div>
              </div>

              {stg.evaluation && (
                <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-100 space-y-2 text-emerald-950">
                  <div className="flex items-center justify-between font-bold">
                    <span>Note Globale : {stg.evaluation.globalGrade} / 20</span>
                    <span className="text-[11px] text-emerald-700 font-normal">Par {stg.evaluation.evaluatorName} le {stg.evaluation.evaluatedAt}</span>
                  </div>
                  <p className="text-xs italic">"{stg.evaluation.comments}"</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Evaluation Modal */}
      {evaluatingInternship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-6 text-xs border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Fiche d'Évaluation de Stage</h3>
                <p className="text-slate-500 text-xs">Stagiaire : {evaluatingInternship.studentName}</p>
              </div>
              <button onClick={() => setEvaluatingInternship(null)} className="font-bold text-slate-400 hover:text-slate-600 text-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitEvaluation} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Note Globale (/20)</label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={globalGrade}
                    onChange={(e) => setGlobalGrade(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-bold text-indigo-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Compétences Techniques (/20)</label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={technicalGrade}
                    onChange={(e) => setTechnicalGrade(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Savoir-être / Soft Skills (/20)</label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={softSkillGrade}
                    onChange={(e) => setSoftSkillGrade(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Ponctualité & Assiduité (/20)</label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={punctualityGrade}
                    onChange={(e) => setPunctualityGrade(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nom du Responsable Évaluateur</label>
                <input
                  type="text"
                  value={evaluatorName}
                  onChange={(e) => setEvaluatorName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Appréciation Générale & Remarques</label>
                <textarea
                  rows={4}
                  required
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Comportement, autonomie, qualité du travail..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEvaluatingInternship(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 shadow-md"
                >
                  Enregistrer & Valider le Stage
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
