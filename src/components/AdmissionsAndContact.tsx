import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/schoolData';

interface AdmissionsAndContactProps {
  onOpenProspectus: () => void;
}

interface InquiryState {
  parentName: string;
  contactDetail: string;
  level: string;
  campus: string;
  message: string;
}

const INITIAL_FORM: InquiryState = {
  parentName: '',
  contactDetail: '',
  level: 'Nursery & Primary',
  campus: 'Primary School: Dele Ahmodu Street, Gbekuba, Apata',
  message: '',
};

export default function AdmissionsAndContact({
  onOpenProspectus,
}: AdmissionsAndContactProps) {
  const [form, setForm] = useState<InquiryState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<InquiryState | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = form.parentName.trim();
    const trimmedContact = form.contactDetail.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (trimmedContact.length < 6) {
      setError('Please provide a valid phone number or email address.');
      return;
    }

    setError('');
    setSubmitted({ ...form, parentName: trimmedName, contactDetail: trimmedContact });
  };

  const buildInquiryText = (data: InquiryState) => {
    return `Hello Roemic Group of Schools Admissions,%0A%0AParent/Guardian: ${encodeURIComponent(
      data.parentName
    )}%0AContact: ${encodeURIComponent(
      data.contactDetail
    )}%0AProspective Level: ${encodeURIComponent(
      data.level
    )}%0APreferred Campus: ${encodeURIComponent(
      data.campus
    )}${data.message.trim() ? `%0ANotes: ${encodeURIComponent(data.message.trim())}` : ''}`;
  };

  return (
    <section id="admissions" className="bg-[#FBF9F5] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Admissions Header + Prospectus Trigger */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-stone-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#661D6B]">
              Enrollment &amp; Enquiries
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#182230]">
              Admissions &amp; Contact
            </h2>
            <p className="mt-3 text-base text-stone-600 leading-relaxed">
              We welcome prospective families to apply for Nursery, Primary, Junior Secondary, and Senior Secondary placement, or to schedule a visit to either of our Apata, Ibadan campuses.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenProspectus}
            className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#182230] bg-white hover:bg-stone-50 border border-stone-300 rounded-md transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8367B]"
          >
            <FileText className="w-4 h-4 text-[#D8367B]" />
            Open School Prospectus
          </button>
        </div>

        {/* Main 2-Column Split: Inquiry Form + Direct Contact & Both Campuses */}
        <div
          id="contact"
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left: Interactive Admission Inquiry Form */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-10 rounded-lg border border-stone-200">
            <h3 className="font-serif text-2xl font-bold text-[#182230]">
              Admission Inquiry
            </h3>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">
              Complete the brief form below to prepare your admission enquiry and connect directly with our Admissions Office via WhatsApp or Email.
            </p>

            {submitted ? (
              <div className="mt-6 p-6 rounded-lg bg-[#FDF6FA] border border-[#F2D7E5] space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#661D6B] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#182230]">
                      Inquiry Ready for {submitted.parentName}
                    </h4>
                    <p className="mt-1 text-sm text-stone-600">
                      Send your pre-filled admission details directly to Roemic Group of Schools using your preferred channel below, or call{' '}
                      <a
                        href={CONTACT_INFO.phones[0].href}
                        className="font-semibold text-[#661D6B] underline underline-offset-2"
                      >
                        {CONTACT_INFO.phones[0].display}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`${CONTACT_INFO.whatsapp.href}?text=${buildInquiryText(
                      submitted
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D8A4E] hover:bg-[#17723F] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send via WhatsApp
                  </a>

                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      `Admission Inquiry — ${submitted.level}`
                    )}&body=${buildInquiryText(submitted)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D8367B] hover:bg-[#B82866] rounded-md transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-stone-600 hover:text-[#182230] underline underline-offset-4"
                  >
                    Start another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-md bg-rose-50 border border-rose-200 text-sm text-rose-800 font-medium"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="parentName"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-1.5"
                    >
                      Parent / Guardian Name
                    </label>
                    <input
                      id="parentName"
                      type="text"
                      required
                      value={form.parentName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, parentName: e.target.value }))
                      }
                      placeholder="e.g., Mr. & Mrs. Adeyemi"
                      className="w-full px-3.5 py-2.5 text-sm text-[#182230] bg-[#FBF9F5] border border-stone-300 rounded-md focus:outline-none focus:border-[#D8367B] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactDetail"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-1.5"
                    >
                      Phone Number or Email
                    </label>
                    <input
                      id="contactDetail"
                      type="text"
                      required
                      value={form.contactDetail}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, contactDetail: e.target.value }))
                      }
                      placeholder="e.g., 0808 000 0000"
                      className="w-full px-3.5 py-2.5 text-sm text-[#182230] bg-[#FBF9F5] border border-stone-300 rounded-md focus:outline-none focus:border-[#D8367B] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="level"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-1.5"
                    >
                      Prospective Class Level
                    </label>
                    <select
                      id="level"
                      value={form.level}
                      onChange={(e) => {
                        const nextLevel = e.target.value;
                        setForm((prev) => ({
                          ...prev,
                          level: nextLevel,
                          campus: nextLevel.includes('Secondary')
                            ? 'No 1 Harmony Lane 8, Commissioner Road, Apata Ibadan'
                            : 'Primary School: Dele Ahmodu Street, Gbekuba, Apata',
                        }));
                      }}
                      className="w-full px-3.5 py-2.5 text-sm text-[#182230] bg-[#FBF9F5] border border-stone-300 rounded-md focus:outline-none focus:border-[#D8367B] focus:bg-white transition-colors"
                    >
                      <option value="Nursery">Nursery</option>
                      <option value="Nursery & Primary">Nursery &amp; Primary</option>
                      <option value="Junior Secondary (JSS 1–3)">
                        Junior Secondary (JSS 1–3)
                      </option>
                      <option value="Senior Secondary (SSS 1–3)">
                        Senior Secondary (SSS 1–3)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="campus"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-1.5"
                    >
                      Preferred Campus
                    </label>
                    <select
                      id="campus"
                      value={form.campus}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, campus: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#182230] bg-[#FBF9F5] border border-stone-300 rounded-md focus:outline-none focus:border-[#D8367B] focus:bg-white transition-colors"
                    >
                      <option value="No 1 Harmony Lane 8, Commissioner Road, Apata Ibadan">
                        Commissioner Road, Apata (Secondary)
                      </option>
                      <option value="Primary School: Dele Ahmodu Street, Gbekuba, Apata">
                        Dele Ahmodu St, Gbekuba, Apata (Primary)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 mb-1.5"
                  >
                    Questions or Preferred Visit Time (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share your child’s age, current class, or any questions about admission..."
                    className="w-full px-3.5 py-2.5 text-sm text-[#182230] bg-[#FBF9F5] border border-stone-300 rounded-md focus:outline-none focus:border-[#D8367B] focus:bg-white transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-white bg-[#D8367B] hover:bg-[#B82866] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#661D6B]"
                >
                  Prepare Admission Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Contact Channels & Both Campus Locations */}
          <div className="lg:col-span-6 space-y-6">
            {/* Contact Channels Card */}
            <div className="bg-white p-6 sm:p-8 rounded-lg border border-stone-200">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8367B]">
                Direct Channels
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-[#182230]">
                Contact Us
              </h3>

              <dl className="mt-6 divide-y divide-stone-200">
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">
                    <Mail className="w-4 h-4 text-[#D8367B]" />
                    Email
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-sm sm:text-base font-semibold text-[#182230] hover:text-[#D8367B] underline underline-offset-4 transition-colors break-all"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">
                    <Phone className="w-4 h-4 text-[#D8367B]" />
                    Telephone
                  </dt>
                  <dd className="flex flex-wrap items-center gap-3 text-sm sm:text-base font-semibold tabular-nums">
                    {CONTACT_INFO.phones.map((phone, i) => (
                      <span key={phone.display} className="inline-flex items-center gap-3">
                        <a
                          href={phone.href}
                          className="text-[#182230] hover:text-[#D8367B] underline underline-offset-4 transition-colors"
                        >
                          {phone.display}
                        </a>
                        {i === 0 && (
                          <span aria-hidden="true" className="text-stone-300">
                            |
                          </span>
                        )}
                      </span>
                    ))}
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <dt className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">
                    <MessageCircle className="w-4 h-4 text-[#1D8A4E]" />
                    WhatsApp Admissions
                  </dt>
                  <dd>
                    <a
                      href={CONTACT_INFO.whatsapp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#1D8A4E] hover:text-[#15693B] underline underline-offset-4 transition-colors tabular-nums"
                    >
                      Chat on WhatsApp ({CONTACT_INFO.whatsapp.display})
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Both School Campuses */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CONTACT_INFO.campuses.map((campus) => (
                <div
                  key={campus.label}
                  className="bg-white p-6 rounded-lg border border-stone-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#661D6B]">
                      <MapPin className="w-4 h-4 text-[#D8367B] shrink-0" />
                      <span>{campus.label}</span>
                    </div>
                    <p className="mt-3 font-serif text-lg font-bold text-[#182230] leading-snug">
                      {campus.rawOriginal}
                    </p>
                    <p className="mt-2 text-xs text-stone-500 leading-relaxed">
                      {campus.levels}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100">
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(
                        campus.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8367B] hover:text-[#661D6B] transition-colors"
                    >
                      View on Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
