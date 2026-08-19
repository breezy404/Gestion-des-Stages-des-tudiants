import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Mail, Phone, MapPin, GraduationCap, FileText, Save, CheckCircle2 } from 'lucide-react';

export const StudentProfile: React.FC = () => {
  const { currentStudent, updateStudentProfile } = useApp();

  if (!currentStudent) return null;

  const [fullName, setFullName] = useState(currentStudent.fullName);
  const [email, setEmail] = useState(currentStudent.email);
  const [phone, setPhone] = useState(currentStudent.phone);
  const [city, setCity] = useState(currentStudent.city);
  const [school, setSchool] = useState(currentStudent.school);
  const [formation, setFormation] = useState(currentStudent.formation);
  const [year, setYear] = useState(currentStudent.year);
  const [skillsText, setSkillsText] = useState(currentStudent.skills.join(', '));
  const [bio, setBio] = useState(currentStudent.bio);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProfile(currentStudent.id, {
      fullName,
      email,
      phone,
      city,
      school,
      formation,
      year,
      skills: skillsText.split(',').map(s => s.trim()).filter(Boolean),
      bio
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16 text-xs">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Mon Profil Étudiant</h2>
        <p className="text-slate-500 text-xs mt-0.5">Mettez à jour vos informations personnelles, votre parcours et vos compétences.</p>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <p className="font-semibold">Profil mis à jour avec succès !</p>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
          <img
            src={currentStudent.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250'}
            alt={fullName}
            className="w-16 h-16 rounded-2xl object-cover border border-slate-200"
          />
          <div>
            <h3 className="font-bold text-slate-900 text-base">{fullName}</h3>
            <p className="text-slate-500 text-xs">{formation}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Nom complet</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Téléphone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Ville</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Établissement</label>
            <input
              type="text"
              value={school}
              onChange={(e) => setSchool(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Filière / Formation</label>
            <input
              type="text"
              value={formation}
              onChange={(e) => setFormation(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
            />
          </div>
        </div>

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
          <label className="block font-semibold text-slate-700 mb-1">Présentation / Bio</label>
          <textarea
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 text-xs"
          />
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 shadow-md flex items-center gap-2"
          >
            <Save className="w-4 h-4" /> Enregistrer les Modifications
          </button>
        </div>
      </form>
    </div>
  );
};
