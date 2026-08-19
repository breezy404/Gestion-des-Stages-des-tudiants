import React from 'react';
import { useApp } from '../../context/AppContext';
import { Briefcase, Search, Bell, LogIn, User, Shield, Building2, GraduationCap } from 'lucide-react';
import { NotificationCenter } from '../shared/NotificationCenter';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onOpenAuth }) => {
  const { currentUser, activeRole, currentStudent, currentCompany } = useApp();

  const getRoleBadge = () => {
    switch (activeRole) {
      case 'admin':
        return (
          <span className="bg-purple-100 text-purple-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-purple-200">
            <Shield className="w-3 h-3" /> Espace Admin
          </span>
        );
      case 'company':
        return (
          <span className="bg-blue-100 text-blue-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-blue-200">
            <Building2 className="w-3 h-3" /> {currentCompany?.name || 'Entreprise'}
          </span>
        );
      case 'student':
        return (
          <span className="bg-emerald-100 text-emerald-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
            <GraduationCap className="w-3 h-3" /> {currentStudent?.fullName || 'Étudiant'}
          </span>
        );
    }
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-[33px] z-40 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-700 bg-clip-text text-transparent">
                StageFlow EST
              </span>
              <span className="hidden sm:block text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                Gestion des Stages Étudiants
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-xl transition-all ${
                activeTab === 'home'
                  ? 'bg-indigo-50 text-indigo-600 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Accueil
            </button>
            <button
              onClick={() => setActiveTab('offers')}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'offers'
                  ? 'bg-indigo-50 text-indigo-600 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Search className="w-3.5 h-3.5" /> Offres de Stage
            </button>

            {/* Role specific dashboard shortcut */}
            {activeRole === 'admin' && (
              <button
                onClick={() => setActiveTab('admin_dashboard')}
                className={`px-3 py-2 rounded-xl transition-all ${
                  activeTab.startsWith('admin')
                    ? 'bg-purple-50 text-purple-700 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Tableau de Bord Admin
              </button>
            )}

            {activeRole === 'company' && (
              <button
                onClick={() => setActiveTab('company_dashboard')}
                className={`px-3 py-2 rounded-xl transition-all ${
                  activeTab.startsWith('company')
                    ? 'bg-blue-50 text-blue-700 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Espace Recruteur
              </button>
            )}

            {activeRole === 'student' && (
              <button
                onClick={() => setActiveTab('student_dashboard')}
                className={`px-3 py-2 rounded-xl transition-all ${
                  activeTab.startsWith('student')
                    ? 'bg-emerald-50 text-emerald-700 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Mon Espace Stage
              </button>
            )}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {getRoleBadge()}

            <NotificationCenter onNavigateTab={(tab) => setActiveTab(tab)} />

            <div className="h-6 w-px bg-slate-200 hidden sm:block" />

            <button
              onClick={() => onOpenAuth('login')}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <LogIn className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">Connexion</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
