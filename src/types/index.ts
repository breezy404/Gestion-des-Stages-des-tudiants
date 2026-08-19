export type UserRole = 'admin' | 'company' | 'student';

export type OfferStatus = 
  | 'Brouillon'
  | 'En attente de validation'
  | 'Validée'
  | 'Refusée'
  | 'Fermée';

export type ApplicationStatus = 
  | 'En attente'
  | 'En cours d\'étude'
  | 'Acceptée'
  | 'Refusée'
  | 'Annulée';

export type InternshipStatus = 
  | 'En attente'
  | 'Validé'
  | 'En cours'
  | 'Terminé'
  | 'Annulé';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Student {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  school: string;
  formation: string;
  year: string;
  skills: string[];
  bio: string;
  cvUrl?: string;
  avatarUrl?: string;
}

export interface Company {
  id: string;
  userId: string;
  name: string;
  sector: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  description: string;
  contactPerson: string;
  isValidated: boolean;
  logoUrl?: string;
}

export interface Offer {
  id: string;
  companyId: string;
  companyName: string;
  companyLogo?: string;
  title: string;
  description: string;
  skills: string[];
  technologies: string[];
  stageType: string; // e.g. "PFE", "Stage Technique", "Stage Observation"
  durationMonths: number;
  startDate: string;
  endDate: string;
  location: string;
  seats: number;
  profileRequired: string;
  status: OfferStatus;
  createdAt: string;
  rejectionReason?: string;
}

export interface Application {
  id: string;
  offerId: string;
  offerTitle: string;
  companyId: string;
  companyName: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  cvUrl: string;
  coverLetter: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt?: string;
}

export interface Evaluation {
  id: string;
  internshipId: string;
  studentId: string;
  companyId: string;
  globalGrade: number; // /20
  technicalGrade: number; // /20
  softSkillGrade: number; // /20
  punctualityGrade: number; // /20
  comments: string;
  evaluatedAt: string;
  evaluatorName: string;
}

export interface Internship {
  id: string;
  applicationId: string;
  offerId: string;
  studentId: string;
  companyId: string;
  studentName: string;
  companyName: string;
  offerTitle: string;
  startDate: string;
  endDate: string;
  supervisor: string;
  supervisorPhone?: string;
  status: InternshipStatus;
  reportUrl?: string;
  reportUploadedAt?: string;
  conventionStatus: 'En attente' | 'Signée' | 'Refusée';
  evaluation?: Evaluation;
}

export interface DocumentItem {
  id: string;
  title: string;
  type: 'CV' | 'Lettre' | 'Convention' | 'Rapport' | 'Attestation' | 'Evaluation';
  studentId: string;
  studentName: string;
  companyName?: string;
  uploadedBy: string;
  date: string;
  fileUrl: string;
  status: 'En attente' | 'Validé' | 'Refusé';
}

export interface AppNotification {
  id: string;
  targetRole: UserRole;
  targetUserId?: string; // Optional specific user target
  title: string;
  message: string;
  date: string;
  isRead: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
  linkTab?: string;
}
