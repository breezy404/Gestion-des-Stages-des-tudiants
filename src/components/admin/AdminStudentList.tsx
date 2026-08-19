import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, GraduationCap, Mail, Phone, MapPin, Eye, FileText, CheckCircle2, UserX } from 'lucide-react';
import { Student } from '../../types';

export const AdminStudentList: React.FC = () => {
  const { students, internships } = useApp();

  const [search, setSearch] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filteredStudents = students.filter(s =>
    s.fullName.toLowerCase().includes(search.toLowerCase()) ||
    s.formation.toLowerCase().includes(search.toLowerCase()) ||
    s.city.toLowerCase().includes(search.toLowerCase()) ||
    s.skills.some(sk => sk.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Gestion des Étudiants</h2>
          <p className="text-slate-500 text-xs mt-0.5">Consultez les profils, les compétences et l'historique de stage des étudiants.</p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher étudiant, filière, ville..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
      </div>

      {/* Student Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden text-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold">
                <th className="p-4">Étudiant</th>
                <th className="p-4">Formation / École</th>
                <th className="p-4">Ville</th>
                <th className="p-4">Compétences Clés</th>
                <th className="p-4">Stage Actuel</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredStudents.map((student) => {
                const activeStage = internships.find(i => i.studentId === student.id);

                return (
                  <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={student.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                          alt={student.fullName}
                          className="w-9 h-9 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{student.fullName}</p>
                          <p className="text-[10px] text-slate-400">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-slate-900">{student.formation}</p>
                      <p className="text-[10px] text-slate-400">{student.school}</p>
                    </td>
                    <td className="p-4">{student.city}</td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {student.skills.slice(0, 3).map((skill, idx) => (
                          <span key={idx} className="bg-indigo-50 text-indigo-700 text-[10px] px-2 py-0.5 rounded font-semibold">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      {activeStage ? (
                        <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full inline-block">
                          {activeStage.companyName}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400">En recherche</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedStudent(student)}
                        className="px-3 py-1.5 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-colors inline-flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> Voir Profil
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Profile Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6 text-xs border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={selectedStudent.avatarUrl}
                  alt={selectedStudent.fullName}
                  className="w-12 h-12 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{selectedStudent.fullName}</h3>
                  <p className="text-slate-500 text-xs">{selectedStudent.email}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedStudent(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p><strong>Téléphone :</strong> {selectedStudent.phone}</p>
              <p><strong>Établissement :</strong> {selectedStudent.school}</p>
              <p><strong>Formation :</strong> {selectedStudent.formation}</p>
              <p><strong>Année :</strong> {selectedStudent.year}</p>
              <p><strong>Ville :</strong> {selectedStudent.city}</p>
              <p><strong>Présentation :</strong> {selectedStudent.bio}</p>
            </div>

            <div>
              <p className="font-bold text-slate-900 mb-2">Compétences :</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedStudent.skills.map((s, idx) => (
                  <span key={idx} className="bg-indigo-50 text-indigo-700 font-semibold px-2.5 py-1 rounded-lg text-xs">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedStudent(null)}
                className="px-4 py-2 bg-slate-900 text-white font-semibold rounded-xl"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
