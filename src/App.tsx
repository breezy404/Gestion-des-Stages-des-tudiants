import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { RoleSwitcherBar } from './components/shared/RoleSwitcherBar';
import { Header } from './components/public/Header';
import { LandingPage } from './components/public/LandingPage';
import { OfferList } from './components/public/OfferList';
import { OfferDetailModal } from './components/public/OfferDetailModal';
import { AuthModal } from './components/auth/AuthModal';

// Admin views
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminStudentList } from './components/admin/AdminStudentList';
import { AdminCompanyList } from './components/admin/AdminCompanyList';
import { AdminOfferModeration } from './components/admin/AdminOfferModeration';
import { AdminInternshipSupervision } from './components/admin/AdminInternshipSupervision';

// Company views
import { CompanyDashboard } from './components/company/CompanyDashboard';
import { CompanyOfferManager } from './components/company/CompanyOfferManager';
import { CompanyApplicationReview } from './components/company/CompanyApplicationReview';
import { CompanyInternsManager } from './components/company/CompanyInternsManager';

// Student views
import { StudentDashboard } from './components/student/StudentDashboard';
import { StudentProfile } from './components/student/StudentProfile';
import { StudentApplications } from './components/student/StudentApplications';
import { StudentInternshipView } from './components/student/StudentInternshipView';

import { Offer, UserRole } from './types';
import { LayoutDashboard, Users, Building2, Briefcase, FileText, GraduationCap, Award, Search, User } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeRole } = useApp();

  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Demo Bar */}
      <RoleSwitcherBar />

      {/* Main App Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={handleOpenAuth}
      />

      {/* Secondary Role Sub-Navbar if inside a role portal */}
      {activeRole === 'admin' && activeTab.startsWith('admin') && (
        <div className="bg-slate-900 text-white text-xs border-b border-slate-800 py-2.5 px-4 sticky top-[97px] z-30 shadow-md">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] uppercase font-bold text-purple-400 mr-2 shrink-0">PORTAIL ADMIN :</span>
            {[
              { id: 'admin_dashboard', label: 'Vue d\'ensemble', icon: LayoutDashboard },
              { id: 'admin_students', label: 'Étudiants', icon: Users },
              { id: 'admin_companies', label: 'Entreprises', icon: Building2 },
              { id: 'admin_offers', label: 'Modération Offres', icon: Briefcase },
              { id: 'admin_internships', label: 'Supervision Stages', icon: GraduationCap }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all flex items-center gap-1.5 shrink-0 ${
                  activeTab === item.id ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {activeRole === 'company' && activeTab.startsWith('company') && (
        <div className="bg-slate-900 text-white text-xs border-b border-slate-800 py-2.5 px-4 sticky top-[97px] z-30 shadow-md">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] uppercase font-bold text-blue-400 mr-2 shrink-0">ESPACE RECRUTEUR :</span>
            {[
              { id: 'company_dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'company_offers', label: 'Mes Offres', icon: Briefcase },
              { id: 'company_applications', label: 'Candidatures', icon: FileText },
              { id: 'company_interns', label: 'Mes Stagiaires & Évaluations', icon: Users }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all flex items-center gap-1.5 shrink-0 ${
                  activeTab === item.id ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {activeRole === 'student' && activeTab.startsWith('student') && (
        <div className="bg-slate-900 text-white text-xs border-b border-slate-800 py-2.5 px-4 sticky top-[97px] z-30 shadow-md">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] uppercase font-bold text-emerald-400 mr-2 shrink-0">ESPACE ÉTUDIANT :</span>
            {[
              { id: 'student_dashboard', label: 'Mon Espace', icon: LayoutDashboard },
              { id: 'student_profile', label: 'Mon Profil', icon: User },
              { id: 'student_applications', label: 'Mes Candidatures', icon: FileText },
              { id: 'student_internship', label: 'Mon Stage Actuel', icon: Award }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all flex items-center gap-1.5 shrink-0 ${
                  activeTab === item.id ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Public Views */}
        {activeTab === 'home' && (
          <LandingPage
            onNavigateOffers={() => setActiveTab('offers')}
            onSelectOffer={(offer) => setSelectedOffer(offer)}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {activeTab === 'offers' && (
          <OfferList onSelectOffer={(offer) => setSelectedOffer(offer)} />
        )}

        {/* Admin Views */}
        {activeTab === 'admin_dashboard' && <AdminDashboard onNavigateTab={setActiveTab} />}
        {activeTab === 'admin_students' && <AdminStudentList />}
        {activeTab === 'admin_companies' && <AdminCompanyList />}
        {activeTab === 'admin_offers' && <AdminOfferModeration />}
        {activeTab === 'admin_internships' && <AdminInternshipSupervision />}

        {/* Company Views */}
        {activeTab === 'company_dashboard' && <CompanyDashboard onNavigateTab={setActiveTab} />}
        {activeTab === 'company_offers' && <CompanyOfferManager />}
        {activeTab === 'company_applications' && <CompanyApplicationReview />}
        {activeTab === 'company_interns' && <CompanyInternsManager />}

        {/* Student Views */}
        {activeTab === 'student_dashboard' && <StudentDashboard onNavigateTab={setActiveTab} />}
        {activeTab === 'student_profile' && <StudentProfile />}
        {activeTab === 'student_applications' && <StudentApplications onNavigateTab={setActiveTab} />}
        {activeTab === 'student_internship' && <StudentInternshipView />}
      </main>

      {/* Offer Detail Modal */}
      {selectedOffer && (
        <OfferDetailModal
          offer={selectedOffer}
          onClose={() => setSelectedOffer(null)}
          onOpenAuth={handleOpenAuth}
        />
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-xs border-t border-slate-800 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-bold text-sm text-indigo-400">StageFlow EST</span>
            <p className="text-slate-400 text-[11px] mt-0.5">
              Plateforme web centralisée de gestion des stages étudiants &bull; Cahier des charges 2026
            </p>
          </div>
          <p className="text-slate-500 text-[11px]">
            &copy; 2026 École Supérieure de Technologie. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
