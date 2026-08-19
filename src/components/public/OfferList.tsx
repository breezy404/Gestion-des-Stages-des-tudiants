import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Offer } from '../../types';
import { Search, Filter, MapPin, Calendar, Clock, Building2, Briefcase, ArrowRight, X } from 'lucide-react';

interface OfferListProps {
  onSelectOffer: (offer: Offer) => void;
}

export const OfferList: React.FC<OfferListProps> = ({ onSelectOffer }) => {
  const { offers } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('Tous');
  const [selectedType, setSelectedType] = useState<string>('Tous');
  const [selectedTech, setSelectedTech] = useState<string>('Tous');

  // Validated offers visible to students/public (Business Rule 3)
  const visibleOffers = offers.filter((o: Offer) => o.status === 'Validée');

  // Filter options
  const cities = ['Tous', ...Array.from(new Set(visibleOffers.map(o => o.location.split(' ')[0])))];
  const stageTypes = ['Tous', ...Array.from(new Set(visibleOffers.map(o => o.stageType)))];
  const allTechs = ['Tous', ...Array.from(new Set(visibleOffers.flatMap(o => o.technologies)))];

  const filteredOffers = visibleOffers.filter((offer) => {
    const matchesSearch = 
      offer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      offer.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCity = selectedCity === 'Tous' || offer.location.toLowerCase().includes(selectedCity.toLowerCase());
    const matchesType = selectedType === 'Tous' || offer.stageType === selectedType;
    const matchesTech = selectedTech === 'Tous' || offer.technologies.includes(selectedTech);

    return matchesSearch && matchesCity && matchesType && matchesTech;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-indigo-500/20 text-indigo-400 rounded-xl">
            <Briefcase className="w-5 h-5" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
            Moteur de Recherche des Stages
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Offres de Stage Disponibles ({filteredOffers.length})
        </h1>
        <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
          Recherchez et filtrez parmi l'ensemble des opportunités de stage validées par l'administration.
        </p>

        {/* Search Input */}
        <div className="pt-2">
          <div className="relative max-w-2xl">
            <Search className="w-5 h-5 absolute left-4 top-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par titre, entreprise, compétence (ex: React, Data, Python)..."
              className="w-full pl-12 pr-4 py-3.5 bg-slate-800 border border-slate-700 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs sm:text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-3.5 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <Filter className="w-4 h-4 text-indigo-600" />
          <span>Filtres de recherche :</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-slate-500 text-[11px] font-medium mb-1">Ville / Localisation</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-medium"
            >
              {cities.map((city, idx) => (
                <option key={idx} value={city}>{city}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 text-[11px] font-medium mb-1">Type de Stage</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-medium"
            >
              {stageTypes.map((type, idx) => (
                <option key={idx} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 text-[11px] font-medium mb-1">Technologie Principale</label>
            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-xs font-medium"
            >
              {allTechs.map((tech, idx) => (
                <option key={idx} value={tech}>{tech}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Offer Cards Grid */}
      {filteredOffers.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-500 space-y-3">
          <Briefcase className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
          <h3 className="text-lg font-bold text-slate-800">Aucune offre trouvée</h3>
          <p className="text-xs">Essayez d'ajuster vos critères de recherche ou de réinitialiser les filtres.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCity('Tous');
              setSelectedType('Tous');
              setSelectedTech('Tous');
            }}
            className="px-4 py-2 bg-indigo-50 text-indigo-600 font-semibold text-xs rounded-xl hover:bg-indigo-100 transition-colors inline-block mt-2"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredOffers.map((offer: Offer) => (
            <div
              key={offer.id}
              onClick={() => onSelectOffer(offer)}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-100">
                    {offer.stageType}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {offer.location}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors text-base">
                    {offer.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-indigo-500" /> {offer.companyName}
                  </p>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                  {offer.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {offer.technologies.map((tech, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2.5 py-0.5 rounded-lg border border-slate-200/60">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-4 text-slate-500 text-[11px]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {offer.durationMonths} Mois
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> Début {offer.startDate}
                  </span>
                </div>

                <span className="text-indigo-600 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Détails & Candidater <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
