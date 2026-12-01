import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto } from '../data/schoolData';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export default function Lightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const photo = isOpen ? photos[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || !photo || currentIndex === null) return null;

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % photos.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.categoryLabel} full-size photograph preview`}
      className="fixed inset-0 z-50 bg-[#0D131D]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 no-print"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between text-white max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-xs sm:text-sm text-stone-300">
          <span className="font-semibold text-[#FFB6D5] uppercase tracking-[0.14em]">
            {photo.categoryLabel}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {currentIndex + 1} / {photos.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo preview"
          className="inline-flex items-center justify-center w-11 h-11 rounded-md text-stone-200 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Uncropped Photo Canvas */}
      <div
        className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-3 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous photograph"
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors mr-4 shrink-0 focus-visible:outline-2 focus-visible:outline-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="relative flex items-center justify-center max-h-[75vh] w-full">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className="max-h-[74vh] max-w-full w-auto h-auto object-contain rounded-md shadow-2xl"
          />
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next photograph"
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors ml-4 shrink-0 focus-visible:outline-2 focus-visible:outline-white"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Caption & Mobile Navigation Controls */}
      <div
        className="max-w-3xl w-full mx-auto text-center space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
          {photo.caption}
        </p>

        <div className="flex sm:hidden items-center justify-center gap-4 pt-1">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-md"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-md"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
