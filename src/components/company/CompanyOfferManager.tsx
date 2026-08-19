import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Briefcase, MapPin, Calendar, Clock, Users, Trash2, Edit3, X, AlertCircle } from 'lucide-react';
import { Offer } from '../../types';

export const CompanyOfferManager: React.FC = () => {
  const { currentCompany, offers, createOffer, deleteOffer } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [stageType, setStageType] = useState('Stage de fin d\'études (PFE)');
  const [durationMonths, setDurationMonths] = useState(6);
  const [startDate, setStartDate] = useState('2026-03-01');
  const [endDate, setEndDate] = useState('2026-08-31');
  const [location, setLocation] = useState('Casablanca');
  const [seats, setSeats] = useState(2);
  const [description, setDescription] = useState('');
  const [profileRequired, setProfileRequired] = useState('');
  const [skillsText, setSkillsText] = useState('React, Node.js, TypeScript');
  const [techText, setTechText] = useState('React 18, Express, PostgreSQL, Git');

  if (!currentCompany) return null;

  const myOffers = offers.filter(o => o.companyId === currentCompany.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createOffer({
      companyId: currentCompany.id,
      title,
      description,
      stageType,
      durationMonths: Number(durationMonths),
      startDate,
      endDate,
      location,
      seats: Number(seats),
      profileRequired,
      skills: skillsText.split(',').map(s => s.trim()).filter(Boolean),
      technologies: techText.split(',').map(t => t.trim()).filter(Boolean)
    });
    setIsModalOpen(false);

    // Reset form
    setTitle('');
    setDescription('');
    setProfileRequired('');
  };

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Mes Offres de Stage</h2>
          <p className="text-slate-500 text-xs mt-0.5">Gérez vos offres publiées et créez de nouvelles opportunités de recrutement.</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          disabled={!currentCompany.isValidated}
          className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-all shadow-md flex items-center gap-2 ${
            currentCompany.isValidated 
              ? 'bg-blue-600 hover:bg-blue-500 text-white' 
              : 'bg-slate-300 text-slate-500 cursor-not-allowed'
          }`}
          title={!currentCompany.isValidated ? 'Votre compte doit être validé par l\'admin pour publier.' : ''}
        >
          <Plus className="w-4 h-4" /> Publier une Offre de Stage
        </button>
      </div>

      {!currentCompany.isValidated && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-2xl text-xs flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <p>
            <strong>Compte en attente de vérification :</strong> L'administration doit valider votre profil entreprise avant que vous ne puissiez créer et publier des offres.
          </p>
        </div>
      )}

      {/* Offer Cards */}
      <div className="space-y-4 text-xs">
        {myOffers.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400 space-y-3">
            <Briefcase className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
            <p className="font-semibold text-slate-700">Aucune offre publiée pour le moment.</p>
            <p className="text-xs">Cliquez sur le bouton "Publier une Offre" pour créer votre premier poste.</p>
          </div>
        ) : (
          myOffers.map((offer: Offer) => (
            <div key={offer.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      offer.status === 'Validée' ? 'bg-emerald-100 text-emerald-800' :
                      offer.status === 'En attente de validation' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {offer.status}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {offer.stageType}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{offer.title}</h3>
                  <p className="text-slate-500 text-xs flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {offer.location} &bull; <Clock className="w-3.5 h-3.5 text-slate-400" /> {offer.durationMonths} Mois
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (confirm('Supprimer cette offre ?')) deleteOffer(offer.id);
                    }}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-slate-100 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                {offer.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {offer.technologies.map((t, idx) => (
                  <span key={idx} className="bg-blue-50 text-blue-700 font-semibold px-2.5 py-0.5 rounded text-[10px]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Offer Creation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]">
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-lg">Créer une Nouvelle Offre de Stage</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Titre de l'Offre de Stage</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Développeur Fullstack React & Node.js (PFE)"
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Type de Stage</label>
                  <select
                    value={stageType}
                    onChange={(e) => setStageType(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  >
                    <option value="Stage de fin d'études (PFE)">Stage de fin d'études (PFE)</option>
                    <option value="Stage Technique">Stage Technique</option>
                    <option value="Stage d'observation">Stage d'observation</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Durée (Mois)</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={durationMonths}
                    onChange={(e) => setDurationMonths(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Date Début</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Date Fin</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nombre de Places</label>
                  <input
                    type="number"
                    min={1}
                    value={seats}
                    onChange={(e) => setSeats(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Localisation / Ville</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ex: Casablanca (Hybride)"
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description détaillée du stage</label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Objectifs du stage, missions confiées..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Profil recherché</label>
                <textarea
                  rows={2}
                  required
                  value={profileRequired}
                  onChange={(e) => setProfileRequired(e.target.value)}
                  placeholder="Niveau d'études requis, diplôme visé..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Compétences (séparées par virgules)</label>
                  <input
                    type="text"
                    value={skillsText}
                    onChange={(e) => setSkillsText(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Technologies clés</label>
                  <input
                    type="text"
                    value={techText}
                    onChange={(e) => setTechText(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-md"
                >
                  Soumettre l'Offre à la Modération Admin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
