import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, SCHOOL_IDENTITY } from '../data/schoolData';

interface FooterProps {
  onOpenProspectus: () => void;
}

export default function Footer({ onOpenProspectus }: FooterProps) {
  return (
    <footer className="bg-[#141B26] text-stone-300 border-t border-white/10 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SCHOOL_IDENTITY.logoSrc}
                alt="Roemic Group of Schools emblem"
                referrerPolicy="no-referrer"
                className="h-12 w-auto rounded-sm bg-white p-1"
              />
              <div>
                <h3 className="font-serif text-xl font-bold text-white">
                  {SCHOOL_IDENTITY.name}
                </h3>
                <p className="text-xs text-[#FFB6D5] font-medium">
                  {SCHOOL_IDENTITY.motto}
                </p>
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
              {SCHOOL_IDENTITY.tagline}. Government Approved and WAEC &amp; NECO Accredited Nursery, Primary &amp; Secondary institution in Apata, Ibadan.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-base font-bold text-white mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#/home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#/about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#/events" className="hover:text-white transition-colors">
                  Events
                </a>
              </li>
              <li>
                <a href="#/about" className="hover:text-white transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#/admissions" className="hover:text-white transition-colors">
                  Admissions
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenProspectus}
                  className="hover:text-white transition-colors text-left"
                >
                  Prospectus
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Locations */}
          <div className="lg:col-span-4">
            <h4 className="font-serif text-base font-bold text-white mb-4">
              Contact &amp; Campuses
            </h4>
            <div className="space-y-3 text-sm">
              <p className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#FFB6D5] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>

              <p className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#FFB6D5] shrink-0 mt-0.5" />
                <span className="tabular-nums">
                  {CONTACT_INFO.phones.map((ph, idx) => (
                    <span key={ph.display}>
                      <a
                        href={ph.href}
                        className="hover:text-white transition-colors"
                      >
                        {ph.display}
                      </a>
                      {idx === 0 ? ' · ' : ''}
                    </span>
                  ))}
                </span>
              </p>

              {CONTACT_INFO.campuses.map((campus) => (
                <p key={campus.label} className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FFB6D5] shrink-0 mt-0.5" />
                  <span className="text-stone-400">{campus.rawOriginal}</span>
                </p>
              ))}
            </div>
          </div>

          {/* Social & Direct Messaging */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-base font-bold text-white mb-4">
              Connect
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-stone-300 hover:text-[#FFB6D5] transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>Instagram</span>
              </a>

              <a
                href={CONTACT_INFO.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-stone-300 hover:text-[#4ADE80] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>{SCHOOL_IDENTITY.copyright}</p>
          <p>{SCHOOL_IDENTITY.tagline}</p>
        </div>
      </div>

      {/* Floating WhatsApp Button (preserving original quick-chat affordance cleanly) */}
      <a
        href={CONTACT_INFO.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Roemic Group of Schools on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#1D8A4E] hover:bg-[#17723F] text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    
      <div className="mt-6 border-t border-white/10 pt-4 text-center text-[11px] text-slate-500">
        Proudly developed by <a href="https://visibyltechnologies.biz" target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-400 transition-colors hover:text-white">Visibyl Technologies</a>
      </div>
</footer>
  );
}
