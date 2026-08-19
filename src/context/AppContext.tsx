import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, UserRole, Student, Company, Offer, Application, Internship, 
  Evaluation, DocumentItem, AppNotification, OfferStatus, ApplicationStatus, InternshipStatus 
} from '../types';
import { 
  initialUsers, initialStudents, initialCompanies, initialOffers, 
  initialApplications, initialInternships, initialDocuments, initialNotifications 
} from '../data/mockData';

interface AppContextType {
  currentUser: User;
  activeRole: UserRole;
  currentStudent?: Student;
  currentCompany?: Company;
  students: Student[];
  companies: Company[];
  offers: Offer[];
  applications: Application[];
  internships: Internship[];
  documents: DocumentItem[];
  notifications: AppNotification[];
  
  // Actions
  switchRole: (role: UserRole, userId?: string) => void;
  createOffer: (offerData: Omit<Offer, 'id' | 'createdAt' | 'status' | 'companyName' | 'companyLogo'>) => void;
  updateOfferStatus: (offerId: string, status: OfferStatus, rejectionReason?: string) => void;
  deleteOffer: (offerId: string) => void;
  applyToOffer: (offerId: string, cvUrl: string, coverLetter: string) => boolean;
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void;
  uploadReport: (internshipId: string, reportUrl: string, fileName: string) => void;
  submitEvaluation: (internshipId: string, evalData: Omit<Evaluation, 'id' | 'internshipId' | 'evaluatedAt'>) => void;
  updateInternshipStatus: (internshipId: string, status: InternshipStatus) => void;
  validateCompany: (companyId: string, isValidated: boolean) => void;
  toggleStudentStatus: (studentId: string) => void;
  markNotificationAsRead: (notificationId: string) => void;
  clearAllNotifications: () => void;
  addNotification: (notif: Omit<AppNotification, 'id' | 'date' | 'isRead'>) => void;
  updateStudentProfile: (studentId: string, profileData: Partial<Student>) => void;
  updateCompanyProfile: (companyId: string, companyData: Partial<Company>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'internship_app_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Try loading state from LocalStorage or fallback to seed data
  const getInitialState = () => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('LocalStorage failed, fallback to mockData:', e);
    }
    return {
      users: initialUsers,
      students: initialStudents,
      companies: initialCompanies,
      offers: initialOffers,
      applications: initialApplications,
      internships: initialInternships,
      documents: initialDocuments,
      notifications: initialNotifications,
      currentUserId: 'user-admin'
    };
  };

  const [state, setState] = useState(getInitialState);

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }, [state]);

  // Current active user object
  const currentUser: User = state.users.find((u: User) => u.id === state.currentUserId) || state.users[0];
  const activeRole: UserRole = currentUser.role;

  const currentStudent = state.students.find((s: Student) => s.userId === currentUser.id);
  const currentCompany = state.companies.find((c: Company) => c.userId === currentUser.id);

  // Switch role and login demo account
  const switchRole = (role: UserRole, targetUserId?: string) => {
    let userToSet: User | undefined;
    if (targetUserId) {
      userToSet = state.users.find((u: User) => u.id === targetUserId);
    } else {
      userToSet = state.users.find((u: User) => u.role === role);
    }
    if (userToSet) {
      setState((prev: any) => ({ ...prev, currentUserId: userToSet!.id }));
    }
  };

  // Helper notification adder
  const addNotification = (notif: Omit<AppNotification, 'id' | 'date' | 'isRead'>) => {
    const newNotif: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      date: new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }),
      isRead: false
    };
    setState((prev: any) => ({
      ...prev,
      notifications: [newNotif, ...prev.notifications]
    }));
  };

  // Offer management
  const createOffer = (offerData: Omit<Offer, 'id' | 'createdAt' | 'status' | 'companyName' | 'companyLogo'>) => {
    const company = currentCompany || state.companies.find((c: Company) => c.id === offerData.companyId);
    const newOffer: Offer = {
      ...offerData,
      id: `off-${Date.now()}`,
      companyName: company ? company.name : 'Entreprise Partners',
      companyLogo: company?.logoUrl || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=250',
      status: 'En attente de validation', // Business Rule 3: Must be validated by admin
      createdAt: new Date().toISOString().split('T')[0]
    };

    setState((prev: any) => ({
      ...prev,
      offers: [newOffer, ...prev.offers]
    }));

    // Notify admin
    addNotification({
      targetRole: 'admin',
      title: 'Nouvelle Offre à Modérer',
      message: `${newOffer.companyName} a soumis une offre : "${newOffer.title}".`,
      type: 'info',
      linkTab: 'offers'
    });
  };

  const updateOfferStatus = (offerId: string, status: OfferStatus, rejectionReason?: string) => {
    setState((prev: any) => {
      const updatedOffers = prev.offers.map((o: Offer) => {
        if (o.id === offerId) {
          return { ...o, status, rejectionReason };
        }
        return o;
      });

      const offer = prev.offers.find((o: Offer) => o.id === offerId);
      if (offer) {
        const company = prev.companies.find((c: Company) => c.id === offer.companyId);
        if (company) {
          addNotification({
            targetRole: 'company',
            targetUserId: company.userId,
            title: `Offre ${status}`,
            message: `Votre offre "${offer.title}" a été marquée comme "${status}".${rejectionReason ? ` Motif: ${rejectionReason}` : ''}`,
            type: status === 'Validée' ? 'success' : 'error',
            linkTab: 'offers'
          });
        }
      }

      return { ...prev, offers: updatedOffers };
    });
  };

  const deleteOffer = (offerId: string) => {
    setState((prev: any) => ({
      ...prev,
      offers: prev.offers.filter((o: Offer) => o.id !== offerId)
    }));
  };

  // Student applies to offer
  const applyToOffer = (offerId: string, cvUrl: string, coverLetter: string): boolean => {
    if (!currentStudent) return false;

    // Check Business Rule 4: Student cannot apply twice to same offer
    const existing = state.applications.find(
      (a: Application) => a.offerId === offerId && a.studentId === currentStudent.id
    );
    if (existing) {
      alert('Vous avez déjà postulé à cette offre.');
      return false;
    }

    const offer = state.offers.find((o: Offer) => o.id === offerId);
    if (!offer) return false;

    const newApp: Application = {
      id: `app-${Date.now()}`,
      offerId,
      offerTitle: offer.title,
      companyId: offer.companyId,
      companyName: offer.companyName,
      studentId: currentStudent.id,
      studentName: currentStudent.fullName,
      studentEmail: currentStudent.email,
      studentPhone: currentStudent.phone,
      cvUrl,
      coverLetter,
      status: 'En attente',
      appliedAt: new Date().toISOString().split('T')[0]
    };

    const company = state.companies.find((c: Company) => c.id === offer.companyId);

    setState((prev: any) => ({
      ...prev,
      applications: [newApp, ...prev.applications]
    }));

    // Notify Company
    if (company) {
      addNotification({
        targetRole: 'company',
        targetUserId: company.userId,
        title: 'Nouvelle Candidature',
        message: `${currentStudent.fullName} a postulé à l'offre "${offer.title}".`,
        type: 'info',
        linkTab: 'applications'
      });
    }

    return true;
  };

  // Company updates application status
  const updateApplicationStatus = (applicationId: string, status: ApplicationStatus) => {
    setState((prev: any) => {
      const app = prev.applications.find((a: Application) => a.id === applicationId);
      if (!app) return prev;

      const updatedApps = prev.applications.map((a: Application) => {
        if (a.id === applicationId) {
          return { ...a, status, updatedAt: new Date().toISOString().split('T')[0] };
        }
        return a;
      });

      let updatedInternships = [...prev.internships];

      // Business Rule 5: Accepted application creates an Internship!
      if (status === 'Acceptée') {
        const student = prev.students.find((s: Student) => s.id === app.studentId);
        const offer = prev.offers.find((o: Offer) => o.id === app.offerId);
        const company = prev.companies.find((c: Company) => c.id === app.companyId);

        const newInternship: Internship = {
          id: `stg-${Date.now()}`,
          applicationId: app.id,
          offerId: app.offerId,
          studentId: app.studentId,
          companyId: app.companyId,
          studentName: app.studentName,
          companyName: app.companyName,
          offerTitle: app.offerTitle,
          startDate: offer ? offer.startDate : new Date().toISOString().split('T')[0],
          endDate: offer ? offer.endDate : '2026-08-31',
          supervisor: company ? company.contactPerson : 'Responsable Stage',
          status: 'En cours',
          conventionStatus: 'En attente'
        };

        updatedInternships.unshift(newInternship);

        // Notify Student
        if (student) {
          addNotification({
            targetRole: 'student',
            targetUserId: student.userId,
            title: '🎉 Candidature Acceptée !',
            message: `Félicitations ! ${app.companyName} a accepté votre candidature pour "${app.offerTitle}". Votre stage est désormais créé.`,
            type: 'success',
            linkTab: 'internship'
          });
        }

        // Notify Admin
        addNotification({
          targetRole: 'admin',
          title: 'Nouveau Stage Créé',
          message: `Un nouveau stage a été créé pour ${app.studentName} chez ${app.companyName}.`,
          type: 'info',
          linkTab: 'internships'
        });
      } else if (status === 'Refusée') {
        const student = prev.students.find((s: Student) => s.id === app.studentId);
        if (student) {
          addNotification({
            targetRole: 'student',
            targetUserId: student.userId,
            title: 'Mise à jour de votre candidature',
            message: `Votre candidature pour "${app.offerTitle}" chez ${app.companyName} a été refusée.`,
            type: 'error',
            linkTab: 'applications'
          });
        }
      }

      return {
        ...prev,
        applications: updatedApps,
        internships: updatedInternships
      };
    });
  };

  // Student uploads report document
  const uploadReport = (internshipId: string, reportUrl: string, fileName: string) => {
    setState((prev: any) => {
      const internship = prev.internships.find((i: Internship) => i.id === internshipId);
      if (!internship) return prev;

      const updatedInternships = prev.internships.map((i: Internship) => {
        if (i.id === internshipId) {
          return {
            ...i,
            reportUrl,
            reportUploadedAt: new Date().toISOString().split('T')[0]
          };
        }
        return i;
      });

      const newDoc: DocumentItem = {
        id: `doc-${Date.now()}`,
        title: fileName || `Rapport_Stage_${internship.studentName}.pdf`,
        type: 'Rapport',
        studentId: internship.studentId,
        studentName: internship.studentName,
        companyName: internship.companyName,
        uploadedBy: internship.studentName,
        date: new Date().toISOString().split('T')[0],
        fileUrl: reportUrl,
        status: 'Validé'
      };

      // Notify Company & Admin
      const company = prev.companies.find((c: Company) => c.id === internship.companyId);
      if (company) {
        addNotification({
          targetRole: 'company',
          targetUserId: company.userId,
          title: 'Rapport de stage déposé',
          message: `${internship.studentName} a déposé son rapport de stage.`,
          type: 'info',
          linkTab: 'interns'
        });
      }

      addNotification({
        targetRole: 'admin',
        title: 'Nouveau rapport déposé',
        message: `Rapport déposé par ${internship.studentName} (${internship.companyName}).`,
        type: 'info',
        linkTab: 'documents'
      });

      return {
        ...prev,
        internships: updatedInternships,
        documents: [newDoc, ...prev.documents]
      };
    });
  };

  // Company completes evaluation
  const submitEvaluation = (internshipId: string, evalData: Omit<Evaluation, 'id' | 'internshipId' | 'evaluatedAt'>) => {
    const newEval: Evaluation = {
      ...evalData,
      id: `eval-${Date.now()}`,
      internshipId,
      evaluatedAt: new Date().toISOString().split('T')[0]
    };

    setState((prev: any) => {
      const internship = prev.internships.find((i: Internship) => i.id === internshipId);
      if (!internship) return prev;

      const updatedInternships = prev.internships.map((i: Internship) => {
        if (i.id === internshipId) {
          return {
            ...i,
            status: 'Terminé' as InternshipStatus,
            evaluation: newEval
          };
        }
        return i;
      });

      const student = prev.students.find((s: Student) => s.id === internship.studentId);
      if (student) {
        addNotification({
          targetRole: 'student',
          targetUserId: student.userId,
          title: 'Évaluation Finale Disponible !',
          message: `Votre stage chez ${internship.companyName} a été évalué avec succès (Note Globale: ${newEval.globalGrade}/20).`,
          type: 'success',
          linkTab: 'internship'
        });
      }

      addNotification({
        targetRole: 'admin',
        title: 'Stage Terminé & Évalué',
        message: `Le stage de ${internship.studentName} chez ${internship.companyName} est officiellement clôturé.`,
        type: 'success',
        linkTab: 'internships'
      });

      return {
        ...prev,
        internships: updatedInternships
      };
    });
  };

  const updateInternshipStatus = (internshipId: string, status: InternshipStatus) => {
    setState((prev: any) => ({
      ...prev,
      internships: prev.internships.map((i: Internship) => i.id === internshipId ? { ...i, status } : i)
    }));
  };

  const validateCompany = (companyId: string, isValidated: boolean) => {
    setState((prev: any) => {
      const company = prev.companies.find((c: Company) => c.id === companyId);
      if (company) {
        addNotification({
          targetRole: 'company',
          targetUserId: company.userId,
          title: isValidated ? 'Compte Entreprise Validé' : 'Statut de compte modifié',
          message: isValidated 
            ? 'Votre compte entreprise a été validé par l\'administration. Vous pouvez désormais publier des offres.' 
            : 'Votre compte entreprise est en attente de vérification.',
          type: isValidated ? 'success' : 'warning'
        });
      }
      return {
        ...prev,
        companies: prev.companies.map((c: Company) => c.id === companyId ? { ...c, isValidated } : c)
      };
    });
  };

  const toggleStudentStatus = (studentId: string) => {
    // For student status toggle demo
    alert(`Statut de l'étudiant mis à jour avec succès.`);
  };

  const markNotificationAsRead = (notificationId: string) => {
    setState((prev: any) => ({
      ...prev,
      notifications: prev.notifications.map((n: AppNotification) => 
        n.id === notificationId ? { ...n, isRead: true } : n
      )
    }));
  };

  const clearAllNotifications = () => {
    setState((prev: any) => ({
      ...prev,
      notifications: prev.notifications.map((n: AppNotification) => ({ ...n, isRead: true }))
    }));
  };

  const updateStudentProfile = (studentId: string, profileData: Partial<Student>) => {
    setState((prev: any) => ({
      ...prev,
      students: prev.students.map((s: Student) => s.id === studentId ? { ...s, ...profileData } : s)
    }));
  };

  const updateCompanyProfile = (companyId: string, companyData: Partial<Company>) => {
    setState((prev: any) => ({
      ...prev,
      companies: prev.companies.map((c: Company) => c.id === companyId ? { ...c, ...companyData } : c)
    }));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        activeRole,
        currentStudent,
        currentCompany,
        students: state.students,
        companies: state.companies,
        offers: state.offers,
        applications: state.applications,
        internships: state.internships,
        documents: state.documents,
        notifications: state.notifications,
        switchRole,
        createOffer,
        updateOfferStatus,
        deleteOffer,
        applyToOffer,
        updateApplicationStatus,
        uploadReport,
        submitEvaluation,
        updateInternshipStatus,
        validateCompany,
        toggleStudentStatus,
        markNotificationAsRead,
        clearAllNotifications,
        addNotification,
        updateStudentProfile,
        updateCompanyProfile
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
