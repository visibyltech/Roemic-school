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
import { GalleryPhoto, SCHOOL_IDENTITY } from './data/schoolData';

type Page = 'home' | 'about' | 'academics' | 'events' | 'admissions' | 'contact';

const PAGE_TITLES: Record<Page, string> = {
  home: 'Home',
  about: 'About Us',
  academics: 'Academics',
  events: 'Gallery & Events',
  admissions: 'Admissions',
  contact: 'Contact Us',
};

function readPage(): Page {
  const value = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return ['home', 'about', 'academics', 'events', 'admissions', 'contact'].includes(value)
    ? (value as Page)
    : 'home';
}

function AcademicsPage() {
  const levels = [
    { title: 'Nursery', detail: 'A nurturing foundation for young learners.', campus: 'Primary & Nursery Campus' },
    { title: 'Primary', detail: 'A structured foundation for continued learning and development.', campus: 'Primary & Nursery Campus' },
    { title: 'Junior Secondary', detail: 'The next stage of the school journey, building knowledge and confidence.', campus: 'Main & Secondary Campus' },
    { title: 'Senior Secondary', detail: 'Senior-level learning with WAEC and NECO examination preparation.', campus: 'Main & Secondary Campus' },
  ];
  return (
    <section className="page-shell bg-[#FBF9F5] py-14 sm:py-20">
      <div className="page-container">
        <p className="eyebrow">Learning at Roemic</p>
        <h1 className="page-heading">Academic Pathways</h1>
        <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-stone-600">
          Roemic Group of Schools provides a learning journey from Nursery and Primary through Junior and Senior Secondary education.
        </p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {levels.map((level, index) => (
            <article key={level.title} className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#D8367B]">0{index + 1} · ACADEMIC LEVEL</span>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-[#182230]">{level.title}</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-600">{level.detail}</p>
              <p className="mt-5 border-t border-stone-100 pt-4 text-xs font-semibold uppercase tracking-wide text-[#661D6B]">{level.campus}</p>
            </article>
          ))}
        </div>
        <a href="#/admissions" className="mt-9 inline-flex min-h-12 items-center justify-center rounded-md bg-[#D8367B] px-6 py-3 font-semibold text-white hover:bg-[#B82866]">Ask about admission</a>
      </div>
    </section>
  );
}

function HomePage({ onOpenProspectus }: { onOpenProspectus: () => void }) {
  return (
    <>
      <Hero onOpenProspectus={onOpenProspectus} />
      <section className="bg-white py-14 sm:py-20">
        <div className="page-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8">
            <p className="eyebrow">Welcome to Roemic</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#182230]">{SCHOOL_IDENTITY.aboutSubtitle}</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-600">Discover our school, academic pathways, campus life and the opportunities available to prospective families.</p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap gap-3">
            <a href="#/about" className="inline-flex min-h-11 items-center rounded-md border border-stone-300 px-5 py-3 text-sm font-semibold text-[#182230] hover:bg-stone-50">Discover our school</a>
            <a href="#/admissions" className="inline-flex min-h-11 items-center rounded-md bg-[#D8367B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#B82866]">Admissions</a>
          </div>
        </div>
      </section>
      <Testimonials />
    </>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>(() => readPage());
  const [lightboxState, setLightboxState] = useState<{ photos: GalleryPhoto[]; index: number | null }>({ photos: [], index: null });
  const [prospectusOpen, setProspectusOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setPage(readPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = `${PAGE_TITLES[page]} | ${SCHOOL_IDENTITY.name}`;
  }, [page]);

  const handleSelectPhoto = (photo: GalleryPhoto, collection: GalleryPhoto[]) => {
    const index = collection.findIndex((item) => item.id === photo.id);
    setLightboxState({ photos: collection, index: index >= 0 ? index : 0 });
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#FBF9F5] text-[#182230]">
      <Navbar activeSection={page} />
      <main className="flex-1 w-full">
        {page === 'home' && <HomePage onOpenProspectus={() => setProspectusOpen(true)} />}
        {page === 'about' && <AboutAndIdentity />}
        {page === 'academics' && <AcademicsPage />}
        {page === 'events' && <EventsGallery onSelectPhoto={handleSelectPhoto} />}
        {(page === 'admissions' || page === 'contact') && <AdmissionsAndContact onOpenProspectus={() => setProspectusOpen(true)} />}
      </main>
      <Footer onOpenProspectus={() => setProspectusOpen(true)} />
      <Lightbox photos={lightboxState.photos} currentIndex={lightboxState.index} onClose={() => setLightboxState({ photos: [], index: null })} onNavigate={(nextIndex) => setLightboxState((prev) => ({ ...prev, index: nextIndex }))} />
      <ProspectusModal open={prospectusOpen} onClose={() => setProspectusOpen(false)} />
    </div>
  );
}
