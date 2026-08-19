import React from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, Building2, GraduationCap, UserCheck, AlertCircle } from 'lucide-react';
import { UserRole } from '../../types';

export const RoleSwitcherBar: React.FC = () => {
  const { currentUser, activeRole, switchRole, students, companies } = useApp();

  return (
    <div className="bg-slate-900 text-white text-xs py-2 px-4 shadow-inner border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <span className="bg-indigo-600 text-white font-semibold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider flex items-center gap-1">
          <UserCheck className="w-3 h-3" /> Mode Démo Multi-Rôles
        </span>
        <span className="text-slate-400 hidden sm:inline">
          Basculez instantanément de rôle pour tester les vues et permissions :
        </span>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {/* Admin button */}
        <button
          onClick={() => switchRole('admin', 'user-admin')}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-medium transition-all ${
            activeRole === 'admin'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-900/40 ring-2 ring-purple-400'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Administrateur</span>
        </button>

        {/* Company options */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-0.5 rounded-full border border-slate-700">
          <span className="text-[10px] text-slate-400 px-2 flex items-center gap-1">
            <Building2 className="w-3 h-3 text-blue-400" /> Entreprise:
          </span>
          {companies.map((comp) => (
            <button
              key={comp.id}
              onClick={() => switchRole('company', comp.userId)}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-all ${
                currentUser.id === comp.userId
                  ? 'bg-blue-600 text-white shadow-sm ring-1 ring-blue-300'
                  : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              {comp.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Student options */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-0.5 rounded-full border border-slate-700">
          <span className="text-[10px] text-slate-400 px-2 flex items-center gap-1">
            <GraduationCap className="w-3 h-3 text-emerald-400" /> Étudiant:
          </span>
          {students.map((stu) => (
            <button
              key={stu.id}
              onClick={() => switchRole('student', stu.userId)}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-all ${
                currentUser.id === stu.userId
                  ? 'bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-300'
                  : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              {stu.fullName.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
