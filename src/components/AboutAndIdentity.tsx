import { motion } from 'motion/react';
import {
  ABOUT_PARAGRAPHS,
  SCHOOL_IDENTITY,
  VISION_AND_MISSION,
  WHY_CHOOSE_POINTS,
} from '../data/schoolData';

export default function AboutAndIdentity() {
  return (
    <>
      {/* ================= ABOUT US (From about.html + Campus Photos) ================= */}
      <section id="about" className="py-20 lg:py-28 bg-[#FBF9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Editorial Narrative Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#661D6B]">
                  About Roemic Group of Schools
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.14] text-[#182230] [text-wrap:balance]">
                  {SCHOOL_IDENTITY.aboutSubtitle.charAt(0).toUpperCase() +
                    SCHOOL_IDENTITY.aboutSubtitle.slice(1)}
                </h2>

                <div className="mt-6 h-px w-20 bg-[#D8367B]" aria-hidden="true" />

                <div className="mt-7 space-y-4 text-base text-stone-700 leading-[1.75] max-w-prose">
                  {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === ABOUT_PARAGRAPHS.length - 1
                          ? 'font-serif italic text-lg text-[#661D6B] pt-2'
                          : ''
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-stone-200 grid grid-cols-2 gap-6">
                <div>
                  <p className="font-serif text-3xl font-bold text-[#182230] tabular-nums">
                    2006
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-stone-500">
                    Year Founded · Apata, Ibadan
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-bold text-[#182230] tabular-nums">
                    2 Campuses
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-stone-500">
                    Nursery, Primary &amp; Secondary
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Campus Photography Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch"
            >
              <figure className="sm:col-span-7 flex flex-col">
                <div className="relative flex-1 min-h-[300px] lg:min-h-0 rounded-lg overflow-hidden bg-stone-200 border border-stone-200">
                  <img
                    src="/images/WhatsApp_Image_2026-01-20_at_2.56.37_AM_2_.jpeg"
                    alt="Roemic Secondary students in uniform walking along the campus corridor with textbooks"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-stone-500 italic font-serif">
                  Senior secondary scholars on the main academic corridor, Apata campus.
                </figcaption>
              </figure>

              <div className="sm:col-span-5 flex flex-col gap-5">
                <figure className="flex-1 flex flex-col">
                  <div className="relative flex-1 min-h-[180px] rounded-lg overflow-hidden bg-stone-200 border border-stone-200">
                    <img
                      src="/images/WhatsApp_Image_2026-01-20_at_2.56.42_AM.jpeg"
                      alt="Roemic Group of Schools courtyard and classroom blocks"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs text-stone-500 italic font-serif">
                    Main campus courtyard &amp; classroom wing.
                  </figcaption>
                </figure>

                <figure className="flex-1 flex flex-col">
                  <div className="relative flex-1 min-h-[180px] rounded-lg overflow-hidden bg-stone-200 border border-stone-200">
                    <img
                      src="/images/WhatsApp_Image_2026-01-20_at_2.56.41_AM.jpeg"
                      alt="Dedicated school basketball and volleyball court"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs text-stone-500 italic font-serif">
                    On-campus multi-sport basketball &amp; volleyball court.
                  </figcaption>
                </figure>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= VISION & MISSION STATEMENTS ================= */}
      <section className="py-20 lg:py-24 bg-[#182230] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB6D5]">
              Guiding Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Vision &amp; Mission Statements
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="p-8 sm:p-10 rounded-lg bg-white/[0.04] border border-white/15 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB6D5]">
                  01 · Direction
                </p>
                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-white">
                  {VISION_AND_MISSION.vision.title}
                </h3>
                <div className="mt-5 h-px w-full bg-white/15" aria-hidden="true" />
                <p className="mt-6 text-base sm:text-lg text-stone-200 leading-relaxed">
                  {VISION_AND_MISSION.vision.statement}
                </p>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="p-8 sm:p-10 rounded-lg bg-white/[0.04] border border-white/15 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB6D5]">
                  02 · Purpose
                </p>
                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-white">
                  {VISION_AND_MISSION.mission.title}
                </h3>
                <div className="mt-5 h-px w-full bg-white/15" aria-hidden="true" />
                <p className="mt-6 text-base sm:text-lg text-stone-200 leading-relaxed">
                  {VISION_AND_MISSION.mission.statement}
                </p>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE ROEMIC GROUP OF SCHOOLS ================= */}
      <section className="py-20 lg:py-28 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8367B]">
                Academic Standards
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-[#182230] [text-wrap:balance]">
                Why Choose Roemic Group of Schools?
              </h2>
              <p className="mt-4 text-base text-stone-600 leading-relaxed">
                Since 2006, families across Apata and Ibadan have trusted Roemic for accredited academics, moral discipline, and holistic student development.
              </p>
              <div className="mt-6">
                <a
                  href="#/admissions"
                  className="inline-flex items-center text-sm font-semibold text-[#661D6B] hover:text-[#D8367B] underline underline-offset-4 transition-colors"
                >
                  Begin your child’s admission journey →
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="divide-y divide-stone-200 border-y border-stone-200">
                {WHY_CHOOSE_POINTS.map((item) => (
                  <li
                    key={item.index}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-1 font-serif text-lg font-semibold text-[#D8367B] tabular-nums">
                      {item.index}.
                    </span>
                    <h3 className="sm:col-span-5 font-serif text-xl font-bold text-[#182230]">
                      {item.title}
                    </h3>
                    <p className="sm:col-span-6 text-sm sm:text-base text-stone-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
