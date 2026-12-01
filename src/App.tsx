import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutAndIdentity from './components/AboutAndIdentity';
import EventsGallery from './components/EventsGallery';
import Testimonials from './components/Testimonials';
import AdmissionsAndContact from './components/AdmissionsAndContact';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import ProspectusModal from './components/ProspectusModal';
import { GalleryPhoto } from './data/schoolData';

const TRACKED_SECTIONS = ['home', 'about', 'events', 'testimonials', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [lightboxState, setLightboxState] = useState<{
    photos: GalleryPhoto[];
    index: number | null;
  }>({ photos: [], index: null });
  const [prospectusOpen, setProspectusOpen] = useState(false);

  // Track active navigation section smoothly during scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0.01,
      }
    );

    for (const id of TRACKED_SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Support legacy /about.html or #about deep-links gracefully
  useEffect(() => {
    if (window.location.pathname.endsWith('about.html')) {
      const aboutEl = document.getElementById('about');
      aboutEl?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectPhoto = (
    photo: GalleryPhoto,
    collection: GalleryPhoto[]
  ) => {
    const index = collection.findIndex((item) => item.id === photo.id);
    setLightboxState({
      photos: collection,
      index: index >= 0 ? index : 0,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#182230]">
      <Navbar activeSection={activeSection} />

      <main className="flex-1">
        <Hero onOpenProspectus={() => setProspectusOpen(true)} />
        <AboutAndIdentity />
        <EventsGallery onSelectPhoto={handleSelectPhoto} />
        <Testimonials />
        <AdmissionsAndContact onOpenProspectus={() => setProspectusOpen(true)} />
      </main>

      <Footer onOpenProspectus={() => setProspectusOpen(true)} />

      <Lightbox
        photos={lightboxState.photos}
        currentIndex={lightboxState.index}
        onClose={() => setLightboxState({ photos: [], index: null })}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, index: nextIndex }))
        }
      />

      <ProspectusModal
        open={prospectusOpen}
        onClose={() => setProspectusOpen(false)}
      />
    </div>
  );
}
