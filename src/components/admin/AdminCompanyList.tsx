import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Building2, Search, CheckCircle2, XCircle, Globe, Phone, Mail, MapPin } from 'lucide-react';
import { Company } from '../../types';

export const AdminCompanyList: React.FC = () => {
  const { companies, validateCompany } = useApp();
  const [search, setSearch] = useState('');

  const filteredCompanies = companies.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.sector.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Gestion des Entreprises</h2>
          <p className="text-slate-500 text-xs mt-0.5">Validez les comptes entreprises partenaires et gérez l'annuaire des recruteurs.</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher entreprise, secteur, ville..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
        {filteredCompanies.map((company: Company) => (
          <div key={company.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={company.logoUrl || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=250'}
                    alt={company.name}
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{company.name}</h3>
                    <p className="text-slate-500 text-[11px]">{company.sector}</p>
                  </div>
                </div>

                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  company.isValidated ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {company.isValidated ? 'Validée' : 'En Attente'}
                </span>
              </div>

              <p className="text-slate-600 text-xs line-clamp-3 leading-relaxed">
                {company.description}
              </p>

              <div className="space-y-1.5 pt-2 text-[11px] text-slate-500 border-t border-slate-100">
                <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {company.address}, {company.city}</p>
                <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {company.email}</p>
                <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400" /> {company.phone}</p>
                <p className="flex items-center gap-1.5 font-semibold text-indigo-600"><Globe className="w-3.5 h-3.5 text-indigo-500" /> {company.website}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              {company.isValidated ? (
                <button
                  onClick={() => validateCompany(company.id, false)}
                  className="w-full py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-1"
                >
                  <XCircle className="w-3.5 h-3.5 text-rose-500" /> Désactiver le compte
                </button>
              ) : (
                <button
                  onClick={() => validateCompany(company.id, true)}
                  className="w-full py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-1 shadow-sm"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Valider le compte entreprise
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
