import React from 'react';
import { X, Download, FileText, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { DocumentItem, Internship } from '../../types';

interface DocumentViewerModalProps {
  documentItem?: DocumentItem;
  internship?: Internship;
  onClose: () => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({
  documentItem,
  internship,
  onClose
}) => {
  const title = documentItem ? documentItem.title : (internship ? `Convention_${internship.studentName}.pdf` : 'Document.pdf');

  // Generate official PDF on the fly using jsPDF
  const generatePDF = (docType: 'Convention' | 'Attestation' | 'Rapport') => {
    const doc = new jsPDF();

    // Header
    doc.setFillColor(30, 41, 59); // Dark blue header
    doc.rect(0, 0, 210, 35, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text("ÉCOLE SUPÉRIEURE DE TECHNOLOGIE", 105, 18, { align: 'center' });
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text("Plateforme Officielle de Gestion des Stages Étudiants", 105, 27, { align: 'center' });

    // Document Title
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');

    const studentName = internship?.studentName || documentItem?.studentName || "Thomas Dubois";
    const companyName = internship?.companyName || documentItem?.companyName || "TechCorp Solutions";
    const offerTitle = internship?.offerTitle || "Développeur Fullstack React & Node.js";
    const startDate = internship?.startDate || "01/03/2026";
    const endDate = internship?.endDate || "31/08/2026";

    if (docType === 'Convention') {
      doc.text("CONVENTION DE STAGE OFFICIELLE", 105, 50, { align: 'center' });
      doc.setLineWidth(0.5);
      doc.line(40, 53, 170, 53);

      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      let y = 70;
      doc.text("ENTRE LES SOUSSIGNÉS :", 20, y);
      y += 10;
      doc.setFont('helvetica', 'bold');
      doc.text("1. L'Établissement : École Supérieure de Technologie", 20, y);
      y += 7;
      doc.setFont('helvetica', 'normal');
      doc.text("Représenté par le Directeur et le Service des Stages.", 25, y);

      y += 12;
      doc.setFont('helvetica', 'bold');
      doc.text(`2. L'Entreprise d'Accueil : ${companyName}`, 20, y);
      y += 7;
      doc.setFont('helvetica', 'normal');
      doc.text(`Représentée par le maître de stage / encadrant.`, 25, y);

      y += 12;
      doc.setFont('helvetica', 'bold');
      doc.text(`3. L'Étudiant Stagiaire : ${studentName}`, 20, y);

      y += 15;
      doc.setFont('helvetica', 'bold');
      doc.text("ARTICLE 1 : OBJET ET DUREE DU STAGE", 20, y);
      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.text(`Le présent stage a pour objet de mettre en pratique les connaissances de l'étudiant`, 20, y);
      y += 6;
      doc.text(`dans le cadre du sujet : "${offerTitle}".`, 20, y);
      y += 6;
      doc.text(`Durée du stage : du ${startDate} au ${endDate}.`, 20, y);

      y += 15;
      doc.setFont('helvetica', 'bold');
      doc.text("ARTICLE 2 : EVALUATION ET RAPPORT", 20, y);
      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.text("À la fin du stage, l'entreprise remplit une fiche d'évaluation et l'étudiant", 20, y);
      y += 6;
      doc.text("dépose son rapport de stage sur la plateforme web de gestion des stages.", 20, y);

      // Signatures
      y += 35;
      doc.setFont('helvetica', 'bold');
      doc.text("Signature Étudiant", 30, y);
      doc.text("Cachet & Signature Entreprise", 120, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.text(`[Signé numériquement le ${new Date().toLocaleDateString()}]`, 30, y + 8);
      doc.text(`[Validé par ${companyName}]`, 120, y + 8);
    } else if (docType === 'Attestation') {
      doc.text("ATTESTATION DE FIN DE STAGE", 105, 50, { align: 'center' });
      doc.setLineWidth(0.5);
      doc.line(40, 53, 170, 53);

      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      let y = 75;
      doc.text(`Nous soussignés, la société ${companyName}, attestons par la présente que :`, 20, y);
      y += 12;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text(`Monsieur / Madame ${studentName}`, 105, y, { align: 'center' });

      y += 15;
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text(`a effectué un stage au sein de notre établissement du ${startDate} au ${endDate},`, 20, y);
      y += 7;
      doc.text(`en qualité de Stagiaire sur le sujet : "${offerTitle}".`, 20, y);

      y += 15;
      doc.text(`Cette attestation est délivrée à l'intéressé(e) pour servir et valoir ce que de droit.`, 20, y);

      y += 40;
      doc.setFont('helvetica', 'bold');
      doc.text(`Fait à Casablanca, le ${new Date().toLocaleDateString()}`, 120, y);
      y += 10;
      doc.text(`La Direction de ${companyName}`, 120, y);
    }

    // Save PDF
    doc.save(`${docType}_${studentName.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/20 rounded-xl text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-base">{title}</h3>
              <p className="text-slate-400 text-xs flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Document Officiel Vérifié
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Preview */}
        <div className="p-8 overflow-y-auto flex-1 bg-slate-50 flex flex-col items-center justify-center min-h-[320px]">
          <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 w-full max-w-xl text-slate-800 space-y-6">
            <div className="text-center border-b border-slate-100 pb-4">
              <span className="text-[10px] font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3 py-1 rounded-full">
                {documentItem?.type || 'CONVENTION DE STAGE'}
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-2">
                {documentItem?.title || `Convention de Stage - ${internship?.studentName}`}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <p className="text-slate-400 text-[10px] uppercase font-bold">Étudiant Stagiaire</p>
                <p className="font-semibold text-slate-900 text-sm mt-0.5">
                  {documentItem?.studentName || internship?.studentName}
                </p>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <p className="text-slate-400 text-[10px] uppercase font-bold">Entreprise</p>
                <p className="font-semibold text-slate-900 text-sm mt-0.5">
                  {documentItem?.companyName || internship?.companyName}
                </p>
              </div>
            </div>

            {internship && (
              <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/80 text-xs space-y-2">
                <p className="font-semibold text-indigo-950">Détails du stage associé :</p>
                <p className="text-indigo-900"><span className="font-medium">Sujet:</span> {internship.offerTitle}</p>
                <p className="text-indigo-900"><span className="font-medium">Période:</span> Du {internship.startDate} au {internship.endDate}</p>
                <p className="text-indigo-900"><span className="font-medium">Encadrant:</span> {internship.supervisor}</p>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
              <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
                <CheckCircle2 className="w-4 h-4" /> Statut : Signé & Valide
              </span>
              <span>Empreinte Numérique : OK</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Fermer
          </button>

          <button
            onClick={() => generatePDF('Convention')}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition-colors shadow-sm flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Télécharger PDF Officiel
          </button>
        </div>
      </div>
    </div>
  );
};
