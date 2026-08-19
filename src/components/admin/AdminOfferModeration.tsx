import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, XCircle, Trash2, Building2, MapPin, Calendar, Clock, AlertTriangle } from 'lucide-react';
import { Offer, OfferStatus } from '../../types';

export const AdminOfferModeration: React.FC = () => {
  const { offers, updateOfferStatus, deleteOffer } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('Tous');

  const filteredOffers = offers.filter(o => {
    if (filterStatus === 'Tous') return true;
    return o.status === filterStatus;
  });

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Modération des Offres de Stage</h2>
          <p className="text-slate-500 text-xs mt-0.5">Vérifiez les critères académiques des offres avant leur publication aux étudiants.</p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-2xl border border-slate-200 text-xs font-semibold">
          {['Tous', 'En attente de validation', 'Validée', 'Refusée'].map((st, idx) => (
            <button
              key={idx}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                filterStatus === st
                  ? 'bg-purple-600 text-white shadow-sm font-bold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 text-xs">
        {filteredOffers.map((offer: Offer) => (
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
                  <Building2 className="w-3.5 h-3.5 text-indigo-600" /> {offer.companyName} &bull; <MapPin className="w-3.5 h-3.5 text-slate-400" /> {offer.location}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {offer.status !== 'Validée' && (
                  <button
                    onClick={() => updateOfferStatus(offer.id, 'Validée')}
                    className="px-3.5 py-2 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Approuver & Publier
                  </button>
                )}

                {offer.status !== 'Refusée' && (
                  <button
                    onClick={() => {
                      const reason = prompt('Motif du refus de l\'offre :', 'Contenu incomplet ou durée non conforme');
                      if (reason) updateOfferStatus(offer.id, 'Refusée', reason);
                    }}
                    className="px-3 py-2 bg-rose-50 text-rose-700 font-semibold rounded-xl hover:bg-rose-100 transition-colors flex items-center gap-1"
                  >
                    <XCircle className="w-4 h-4" /> Refuser
                  </button>
                )}

                <button
                  onClick={() => {
                    if (confirm('Supprimer cette offre ?')) deleteOffer(offer.id);
                  }}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-slate-100 rounded-xl"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {offer.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px] text-slate-500">
              <div><span className="font-semibold text-slate-900">Durée :</span> {offer.durationMonths} Mois</div>
              <div><span className="font-semibold text-slate-900">Début :</span> {offer.startDate}</div>
              <div><span className="font-semibold text-slate-900">Places :</span> {offer.seats}</div>
              <div><span className="font-semibold text-slate-900">Créée le :</span> {offer.createdAt}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
