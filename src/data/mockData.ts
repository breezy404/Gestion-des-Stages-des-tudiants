import { User, Student, Company, Offer, Application, Internship, DocumentItem, AppNotification } from '../types';

export const initialUsers: User[] = [
  {
    id: 'user-admin',
    name: 'Admin Supérieur',
    email: 'admin@est.ac.ma',
    role: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'user-company-1',
    name: 'TechCorp Solutions',
    email: 'contact@techcorp.ma',
    role: 'company',
    avatarUrl: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'user-company-2',
    name: 'InnovSoft Tech',
    email: 'rh@innovsoft.io',
    role: 'company',
    avatarUrl: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'user-student-1',
    name: 'Thomas Dubois',
    email: 'thomas.dubois@student.ac.ma',
    role: 'student',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'user-student-2',
    name: 'Yasmine Benali',
    email: 'yasmine.benali@student.ac.ma',
    role: 'student',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250'
  }
];

export const initialStudents: Student[] = [
  {
    id: 'stu-1',
    userId: 'user-student-1',
    fullName: 'Thomas Dubois',
    email: 'thomas.dubois@student.ac.ma',
    phone: '+212 6 12 34 56 78',
    city: 'Casablanca',
    school: 'École Supérieure de Technologie',
    formation: 'Génie Informatique & Web',
    year: '2ème année DUT / Licence',
    skills: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Git'],
    bio: 'Élève ingénieur passionné par le développement Fullstack Web & Mobile. En recherche active d\'un stage PFE de 4 à 6 mois.',
    cvUrl: '#',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'stu-2',
    userId: 'user-student-2',
    fullName: 'Yasmine Benali',
    email: 'yasmine.benali@student.ac.ma',
    phone: '+212 6 98 76 54 32',
    city: 'Rabat',
    school: 'Faculté des Sciences et Techniques',
    formation: 'Data Science & Intelligence Artificielle',
    year: 'Master 2 Data Science',
    skills: ['Python', 'TensorFlow', 'Pandas', 'SQL', 'Scikit-Learn', 'Power BI'],
    bio: 'Étudiante en Data Science orientée vers l\'apprentissage automatique et l\'analyse prédictive.',
    cvUrl: '#',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250'
  }
];

export const initialCompanies: Company[] = [
  {
    id: 'comp-1',
    userId: 'user-company-1',
    name: 'TechCorp Solutions',
    sector: 'Développement Logiciel & Cloud',
    city: 'Casablanca',
    address: '120 Boulevard Zerktouni, Etage 4',
    phone: '+212 5 22 11 22 33',
    email: 'contact@techcorp.ma',
    website: 'https://techcorp.ma',
    description: 'Entreprise de services du numérique spécialisée dans la transformation digitale, l\'architecture Cloud et le développement applicatif web.',
    contactPerson: 'Karim Mansouri (Responsable RH)',
    isValidated: true,
    logoUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'comp-2',
    userId: 'user-company-2',
    name: 'InnovSoft Tech',
    sector: 'Intelligence Artificielle & Big Data',
    city: 'Rabat',
    address: 'Technopolis, Bâtiment B1',
    phone: '+212 5 37 99 88 77',
    email: 'rh@innovsoft.io',
    website: 'https://innovsoft.io',
    description: 'Start-up innovante opérant dans le développement de modèles de Machine Learning et de solutions analytiques avancées.',
    contactPerson: 'Sarah Alami (Lead Recruteur)',
    isValidated: true,
    logoUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'comp-3',
    userId: 'user-company-3',
    name: 'CyberShield Systems',
    sector: 'Cybersécurité & Réseaux',
    city: 'Tanger',
    address: 'Free Zone Tanger, Lot 45',
    phone: '+212 5 39 12 34 56',
    email: 'contact@cybershield.ma',
    website: 'https://cybershield.ma',
    description: 'Cabinet de conseil et d\'audit en sécurité informatique, protection des données et gouvernance des systèmes d\'information.',
    contactPerson: 'Nabil Tazi (Directeur Technique)',
    isValidated: false, // En attente de validation admin
    logoUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=250'
  }
];

export const initialOffers: Offer[] = [
  {
    id: 'off-1',
    companyId: 'comp-1',
    companyName: 'TechCorp Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=250',
    title: 'Développeur Fullstack React & Node.js (PFE)',
    description: 'Au sein de notre équipe de développement Web, vous participerez à la conception et la mise en oeuvre d\'une plateforme SaaS moderne. Vous développerez des API RESTful sous Node.js/Express et construirez une interface utilisateur réactive avec React et Tailwind CSS.',
    skills: ['React', 'Node.js', 'TypeScript', 'REST API', 'Git'],
    technologies: ['React 18', 'Node.js', 'Express', 'PostgreSQL', 'Docker'],
    stageType: 'Stage de fin d\'études (PFE)',
    durationMonths: 6,
    startDate: '2026-03-01',
    endDate: '2026-08-31',
    location: 'Casablanca (Hybride)',
    seats: 3,
    profileRequired: 'Étudiant en Bac+5 / Licence 3 en Génie Informatique avec de bonnes bases en JavaScript/TypeScript et passionné par le Web.',
    status: 'Validée',
    createdAt: '2026-02-10'
  },
  {
    id: 'off-2',
    companyId: 'comp-2',
    companyName: 'InnovSoft Tech',
    companyLogo: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=250',
    title: 'Ingénieur Stagiaire Data Science & ML',
    description: 'Rejoignez notre laboratoire de R&D pour concevoir des modèles de traitement automatique du langage (NLP) et de prédiction de séries temporelles pour le secteur bancaire.',
    skills: ['Python', 'Scikit-Learn', 'PyTorch', 'SQL'],
    technologies: ['Python 3.11', 'PyTorch', 'Pandas', 'FastAPI', 'MLflow'],
    stageType: 'Stage PFE Master / Ingénieur',
    durationMonths: 5,
    startDate: '2026-03-15',
    endDate: '2026-08-15',
    location: 'Rabat',
    seats: 2,
    profileRequired: 'Profil Bac+5 Data Science, Mathématiques Appliquées ou IA. Solides connaissances en algorithmes de Machine Learning.',
    status: 'Validée',
    createdAt: '2026-02-12'
  },
  {
    id: 'off-3',
    companyId: 'comp-1',
    companyName: 'TechCorp Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=250',
    title: 'Stagiaire DevOps & Cloud Architecture',
    description: 'Participation à l\'automatisation du CI/CD et à la gestion de l\'infrastructure Kubernetes sur AWS.',
    skills: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Linux'],
    technologies: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform'],
    stageType: 'Stage Technique',
    durationMonths: 4,
    startDate: '2026-04-01',
    endDate: '2026-07-31',
    location: 'Casablanca',
    seats: 1,
    profileRequired: 'Bac+4/5 avec appétence pour l\'administration système et les méthodologies DevOps.',
    status: 'En attente de validation', // En attente validation admin
    createdAt: '2026-02-18'
  }
];

export const initialApplications: Application[] = [
  {
    id: 'app-1',
    offerId: 'off-1',
    offerTitle: 'Développeur Fullstack React & Node.js (PFE)',
    companyId: 'comp-1',
    companyName: 'TechCorp Solutions',
    studentId: 'stu-1',
    studentName: 'Thomas Dubois',
    studentEmail: 'thomas.dubois@student.ac.ma',
    studentPhone: '+212 6 12 34 56 78',
    cvUrl: '#',
    coverLetter: 'Madame, Monsieur,\n\nPassionné par l\'écosystème React et Node.js, je souhaite postuler à votre offre de stage PFE. Mes projets universitaires m\'ont permis de maîtriser TypeScript et le développement d\'API REST. Je serais ravi d\'apporter mon dynamisme à TechCorp Solutions.\n\nCordialement,\nThomas Dubois',
    status: 'Acceptée',
    appliedAt: '2026-02-15',
    updatedAt: '2026-02-17'
  },
  {
    id: 'app-2',
    offerId: 'off-2',
    offerTitle: 'Ingénieur Stagiaire Data Science & ML',
    companyId: 'comp-2',
    companyName: 'InnovSoft Tech',
    studentId: 'stu-2',
    studentName: 'Yasmine Benali',
    studentEmail: 'yasmine.benali@student.ac.ma',
    studentPhone: '+212 6 98 76 54 32',
    cvUrl: '#',
    coverLetter: 'Madame, Monsieur,\n\nActuellement en Master 2 Data Science, je possède de solides compétences en modélisation prédictive avec Python et PyTorch. L\'orientation R&D de InnovSoft Tech correspond parfaitement à mon projet professionnel.\n\nCordialement,\nYasmine Benali',
    status: 'En cours d\'étude',
    appliedAt: '2026-02-16'
  }
];

export const initialInternships: Internship[] = [
  {
    id: 'stg-1',
    applicationId: 'app-1',
    offerId: 'off-1',
    studentId: 'stu-1',
    companyId: 'comp-1',
    studentName: 'Thomas Dubois',
    companyName: 'TechCorp Solutions',
    offerTitle: 'Développeur Fullstack React & Node.js (PFE)',
    startDate: '2026-03-01',
    endDate: '2026-08-31',
    supervisor: 'Karim Mansouri',
    supervisorPhone: '+212 5 22 11 22 33',
    status: 'En cours',
    conventionStatus: 'Signée',
    reportUrl: '#',
    reportUploadedAt: '2026-06-15'
  }
];

export const initialDocuments: DocumentItem[] = [
  {
    id: 'doc-1',
    title: 'CV_Thomas_Dubois_2026.pdf',
    type: 'CV',
    studentId: 'stu-1',
    studentName: 'Thomas Dubois',
    companyName: 'TechCorp Solutions',
    uploadedBy: 'Thomas Dubois',
    date: '2026-02-15',
    fileUrl: '#',
    status: 'Validé'
  },
  {
    id: 'doc-2',
    title: 'Convention_Stage_Thomas_Dubois_TechCorp.pdf',
    type: 'Convention',
    studentId: 'stu-1',
    studentName: 'Thomas Dubois',
    companyName: 'TechCorp Solutions',
    uploadedBy: 'Administration',
    date: '2026-02-18',
    fileUrl: '#',
    status: 'Validé'
  },
  {
    id: 'doc-3',
    title: 'Rapport_Intermediaire_PFE_Thomas_Dubois.pdf',
    type: 'Rapport',
    studentId: 'stu-1',
    studentName: 'Thomas Dubois',
    companyName: 'TechCorp Solutions',
    uploadedBy: 'Thomas Dubois',
    date: '2026-06-15',
    fileUrl: '#',
    status: 'Validé'
  }
];

export const initialNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    targetRole: 'company',
    targetUserId: 'user-company-1',
    title: 'Nouvelle Candidature Reçue',
    message: 'L\'étudiant Thomas Dubois a candidaté à l\'offre "Développeur Fullstack React & Node.js (PFE)".',
    date: '2026-02-15 10:30',
    isRead: false,
    type: 'info',
    linkTab: 'applications'
  },
  {
    id: 'notif-2',
    targetRole: 'admin',
    title: 'Nouvelle offre en attente de modération',
    message: 'L\'entreprise TechCorp Solutions a soumis l\'offre "Stagiaire DevOps & Cloud Architecture".',
    date: '2026-02-18 14:20',
    isRead: false,
    type: 'warning',
    linkTab: 'offers'
  },
  {
    id: 'notif-3',
    targetRole: 'student',
    targetUserId: 'user-student-1',
    title: 'Félicitations ! Candidature Acceptée',
    message: 'Votre candidature pour l\'offre "Développeur Fullstack React & Node.js" a été acceptée par TechCorp Solutions.',
    date: '2026-02-17 09:15',
    isRead: true,
    type: 'success',
    linkTab: 'applications'
  }
];
