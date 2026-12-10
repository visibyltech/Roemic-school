import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Pause,
  Play,
} from 'lucide-react';
import { HERO_SLIDES, SCHOOL_IDENTITY } from '../data/schoolData';

interface HeroProps {
  onOpenProspectus: () => void;
}

const ACCREDITATION_STRIP = [
  {
    kicker: 'Heritage',
    value: 'Established 2006',
  },
  {
    kicker: 'Recognition',
    value: 'Government Approved',
  },
  {
    kicker: 'Examination',
    value: 'WAEC & NECO Accredited',
  },
  {
    kicker: 'Pathways',
    value: 'Nursery · Primary · Secondary',
  },
];

const SLIDE_INTERVAL_MS = 5500;

export default function Hero({ onOpenProspectus }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Roemic Group of Schools photo showcase"
      className="relative bg-[#182230] text-white overflow-hidden"
    >
      {/* Main Photographic Slideshow Stage */}
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={currentSlide.id}
            src={currentSlide.src}
            alt={currentSlide.alt}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute inset-0 w-full h-full object-cover ${currentSlide.objectPosition}`}
          />
        </AnimatePresence>

        {/* Editorial Scrim preserving both subject clarity and high-contrast typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141B26]/95 via-[#182230]/78 to-[#661D6B]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141B26]/85 via-transparent to-[#141B26]/30"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#FFB6D5] mb-4">
                {SCHOOL_IDENTITY.motto}
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white [text-wrap:balance]">
                {SCHOOL_IDENTITY.name}
              </h1>

              <p className="mt-5 text-lg sm:text-xl lg:text-2xl font-normal text-stone-100 leading-relaxed max-w-xl">
                {SCHOOL_IDENTITY.tagline}
              </p>

              <p className="mt-3 text-sm sm:text-base text-stone-300 leading-relaxed max-w-xl">
                Nurturing excellence, character, and leadership across Nursery, Primary, Junior &amp; Senior Secondary levels in Apata, Ibadan.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#/admissions"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#D8367B] hover:bg-[#B82866] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Apply for Admission
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onOpenProspectus}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/40 backdrop-blur-sm rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <FileText className="w-4 h-4" />
                  Prospectus
                </button>
              </div>
            </motion.div>

            {/* Editorial Slideshow Controls & Active Caption */}
            <div className="flex flex-col sm:flex-row lg:flex-col lg:items-end justify-between gap-3 pt-4 lg:pt-0">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-stone-200">
                <span className="text-[#FFB6D5] tabular-nums mr-2">
                  0{activeIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                {currentSlide.label}
              </p>

              <div className="flex items-center gap-2">
                <div
                  className="flex items-center gap-1.5 mr-2"
                  role="tablist"
                  aria-label="Select hero photograph"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                          isActive
                            ? 'w-7 bg-[#FF5FA2]'
                            : 'w-2.5 bg-white/40 hover:bg-white/70'
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous hero photograph"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 border border-white/25 text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 border border-white/25 text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  {isPaused ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next hero photograph"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 border border-white/25 text-white transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Institutional Anchor Strip */}
      <div className="relative z-10 bg-[#141B26] border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {ACCREDITATION_STRIP.map((item) => (
              <div key={item.kicker} className="py-5 px-2 sm:px-6 first:pl-0">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#FFB6D5] font-medium">
                  {item.kicker}
                </p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
