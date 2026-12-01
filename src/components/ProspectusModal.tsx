import { useEffect } from 'react';
import { Printer, X, Mail, Phone, MapPin } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  CONTACT_INFO,
  SCHOOL_IDENTITY,
  VISION_AND_MISSION,
  WHY_CHOOSE_POINTS,
} from '../data/schoolData';

interface ProspectusModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ProspectusModal({ open, onClose }: ProspectusModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Roemic Group of Schools Digital Prospectus"
      className="fixed inset-0 z-50 bg-[#141B26]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-lg shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#182230] text-white no-print">
          <div className="flex items-center gap-3">
            <img
              src={SCHOOL_IDENTITY.logoSrc}
              alt="Roemic Group of Schools Logo"
              referrerPolicy="no-referrer"
              className="h-8 w-auto bg-white rounded-sm p-0.5"
            />
            <div>
              <p className="font-serif text-base font-bold leading-tight">
                School Information Prospectus
              </p>
              <p className="text-xs text-stone-300">
                {SCHOOL_IDENTITY.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-[#D8367B] hover:bg-[#B82866] text-white rounded-md transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close prospectus"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Prospectus Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-[#182230]">
          <div className="text-center pb-6 border-b border-stone-200">
            <img
              src={SCHOOL_IDENTITY.logoSrc}
              alt="Roemic Group of Schools emblem"
              referrerPolicy="no-referrer"
              className="h-14 w-auto mx-auto mb-3"
            />
            <h2 className="font-serif text-3xl font-bold text-[#182230]">
              {SCHOOL_IDENTITY.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#661D6B]">
              {SCHOOL_IDENTITY.motto} · {SCHOOL_IDENTITY.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold text-[#182230] mb-3">
              Institutional Profile
            </h3>
            <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
              {ABOUT_PARAGRAPHS.slice(0, 4).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#FBF9F5] p-5 rounded-lg border border-stone-200">
            <div>
              <h4 className="font-serif text-base font-bold text-[#661D6B] mb-1.5">
                {VISION_AND_MISSION.vision.title}
              </h4>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {VISION_AND_MISSION.vision.statement}
              </p>
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-[#D8367B] mb-1.5">
                {VISION_AND_MISSION.mission.title}
              </h4>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {VISION_AND_MISSION.mission.statement}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-xl font-bold text-[#182230] mb-3">
              Accreditation &amp; Academic Pillars
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-stone-700">
              {WHY_CHOOSE_POINTS.map((item) => (
                <li
                  key={item.index}
                  className="flex items-start gap-2.5 p-3 rounded-md bg-stone-50 border border-stone-200"
                >
                  <span className="font-serif font-bold text-[#D8367B] tabular-nums">
                    {item.index}.
                  </span>
                  <span className="font-medium text-[#182230]">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-serif font-bold text-[#182230] mb-2">
                School Campuses
              </h4>
              <div className="space-y-2 text-stone-600">
                {CONTACT_INFO.campuses.map((c) => (
                  <p key={c.label} className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#D8367B] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#182230]">{c.label}:</strong>{' '}
                      {c.address}
                    </span>
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-serif font-bold text-[#182230] mb-2">
                Admissions Office
              </h4>
              <div className="space-y-2 text-stone-600">
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#D8367B] shrink-0" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-[#182230] underline underline-offset-2"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#D8367B] shrink-0" />
                  <span>
                    {CONTACT_INFO.phones.map((ph, idx) => (
                      <span key={ph.display}>
                        <a
                          href={ph.href}
                          className="hover:text-[#182230] underline underline-offset-2 tabular-nums"
                        >
                          {ph.display}
                        </a>
                        {idx === 0 ? ' | ' : ''}
                      </span>
                    ))}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
