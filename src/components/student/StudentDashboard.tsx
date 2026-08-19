import React from 'react';
import { useApp } from '../../context/AppContext';
import { GraduationCap, Briefcase, FileText, CheckCircle2, Clock, Award, ArrowRight, User } from 'lucide-react';
import { Application, Internship } from '../../types';

interface StudentDashboardProps {
  onNavigateTab: (tab: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigateTab }) => {
  const { currentStudent, applications, internships } = useApp();

  if (!currentStudent) return null;

  const myApps = applications.filter(a => a.studentId === currentStudent.id);
  const myInternship = internships.find(i => i.studentId === currentStudent.id);

  return (
    <div className="space-y-8 pb-16">
      {/* Student Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-8 border border-emerald-800 shadow-2xl flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentStudent.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250'}
            alt={currentStudent.fullName}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-emerald-500/20 text-emerald-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                Espace Stagiaire / Étudiant
              </span>
              <span className="text-[10px] font-bold text-teal-200">
                {currentStudent.year}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{currentStudent.fullName}</h1>
            <p className="text-emerald-200 text-xs mt-0.5">{currentStudent.formation} &bull; {currentStudent.school}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab('student_profile')}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-2xl border border-slate-700 transition-all flex items-center gap-2"
          >
            <User className="w-4 h-4" /> Modifier Mon Profil
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Mes Candidatures</span>
            <FileText className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">{myApps.length}</p>
          <p className="text-[10px] text-indigo-600 font-semibold">
            {myApps.filter(a => a.status === 'Acceptée').length} Acceptée(s)
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Mon Stage Actuel</span>
            <Briefcase className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">
            {myInternship ? '1 Active' : '0'}
          </p>
          <p className="text-[10px] text-emerald-600 font-semibold">
            {myInternship ? myInternship.companyName : 'En recherche'}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span>Évaluation Finale</span>
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-black text-slate-900">
            {myInternship?.evaluation ? `${myInternship.evaluation.globalGrade}/20` : 'En attente'}
          </p>
          <p className="text-[10px] text-purple-600 font-semibold">Note attribuée</p>
        </div>
      </div>

      {/* Active Stage Quick Banner if exists */}
      {myInternship && (
        <div className="bg-gradient-to-r from-indigo-50 to-emerald-50 p-6 rounded-3xl border border-indigo-100 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
              Stage En Cours ({myInternship.status})
            </span>
            <h3 className="font-bold text-slate-900 text-base">{myInternship.offerTitle}</h3>
            <p className="text-slate-600 text-xs">
              Entreprise : <strong>{myInternship.companyName}</strong> &bull; Encadrant : {myInternship.supervisor}
            </p>
          </div>

          <button
            onClick={() => onNavigateTab('student_internship')}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl shadow-md transition-all flex items-center gap-2"
          >
            Accéder à Mon Stage <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
