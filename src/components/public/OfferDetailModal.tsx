import React, { useState } from 'react';
import { X, Building2, MapPin, Calendar, Clock, Users, CheckCircle2, FileText, Send, AlertCircle } from 'lucide-react';
import { Offer, Application } from '../../types';
import { useApp } from '../../context/AppContext';

interface OfferDetailModalProps {
  offer: Offer;
  onClose: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const OfferDetailModal: React.FC<OfferDetailModalProps> = ({ offer, onClose, onOpenAuth }) => {
  const { activeRole, currentStudent, applications, applyToOffer } = useApp();

  const [coverLetter, setCoverLetter] = useState(
    `Madame, Monsieur,\n\nPassionné(e) par votre domaine et particulièrement intéressé(e) par l'opportunité "${offer.title}", je souhaite déposer ma candidature. Mes compétences en ${offer.skills.join(', ')} me permettront de contribuer activement à vos projets.\n\nCordialement,`
  );
  const [cvFile, setCvFile] = useState('CV_Officiel_Student.pdf');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Check if student already applied (Règle 4)
  const existingApp = currentStudent ? applications.find(
    (a: Application) => a.offerId === offer.id && a.studentId === currentStudent.id
  ) : undefined;

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentStudent) {
      onOpenAuth('login');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const success = applyToOffer(offer.id, cvFile, coverLetter);
      setIsSubmitting(false);
      if (success) {
        setAppliedSuccess(true);
      }
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-start justify-between relative">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/30">
                {offer.stageType}
              </span>
              <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" /> {offer.location}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">{offer.title}</h2>
            <p className="text-xs text-indigo-300 font-semibold flex items-center gap-1.5">
              <Building2 className="w-4 h-4" /> {offer.companyName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-slate-700 flex-1">
          {/* Key metadata grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Durée</p>
              <p className="font-semibold text-slate-900 text-xs mt-0.5 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-indigo-600" /> {offer.durationMonths} Mois
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Date de début</p>
              <p className="font-semibold text-slate-900 text-xs mt-0.5 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-indigo-600" /> {offer.startDate}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Places offertes</p>
              <p className="font-semibold text-slate-900 text-xs mt-0.5 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-indigo-600" /> {offer.seats} poste{offer.seats > 1 ? 's' : ''}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold">Statut Offre</p>
              <span className="inline-block mt-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                {offer.status}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm">Description du poste</h3>
            <p className="leading-relaxed text-slate-600 whitespace-pre-line">
              {offer.description}
            </p>
          </div>

          {/* Profile required */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm">Profil recherché</h3>
            <p className="leading-relaxed text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              {offer.profileRequired}
            </p>
          </div>

          {/* Technologies */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-sm">Technologies & Compétences</h3>
            <div className="flex flex-wrap gap-2">
              {offer.technologies.map((tech, idx) => (
                <span key={idx} className="bg-indigo-50 text-indigo-700 font-semibold px-3 py-1 rounded-xl text-xs border border-indigo-100">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Application Section */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" /> Postuler à cette offre
            </h3>

            {existingApp ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-xs">Candidature déjà transmise !</p>
                  <p className="text-[11px] text-emerald-700 mt-0.5">
                    Vous avez déjà candidaté le {existingApp.appliedAt}. Statut actuel : <strong className="uppercase">{existingApp.status}</strong>.
                  </p>
                </div>
              </div>
            ) : appliedSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-xs">Candidature envoyée avec succès !</p>
                  <p className="text-[11px] text-emerald-700 mt-0.5">
                    Votre candidature a été transmise à l'entreprise. Vous recevrez une notification lors du traitement.
                  </p>
                </div>
              </div>
            ) : activeRole !== 'student' ? (
              <div className="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <p className="text-xs font-medium">
                    Vous devez être connecté en tant qu'<strong>Étudiant</strong> pour pouvoir postuler.
                  </p>
                </div>
                <button
                  onClick={() => onOpenAuth('login')}
                  className="px-3 py-1.5 bg-amber-600 text-white font-semibold rounded-xl text-xs hover:bg-amber-700 transition-colors shrink-0"
                >
                  Se connecter
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Lettre de motivation
                  </label>
                  <textarea
                    rows={4}
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    required
                    className="w-full p-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Fichier CV à joindre
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={cvFile}
                      onChange={(e) => setCvFile(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs"
                    />
                    <span className="text-[10px] text-slate-400 font-medium">Format PDF</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-md flex items-center justify-center gap-2 text-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Transmission en cours...' : 'Envoyer ma candidature'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
