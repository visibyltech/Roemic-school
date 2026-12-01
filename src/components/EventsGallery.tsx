import { useState } from 'react';
import { Expand, Image as ImageIcon } from 'lucide-react';
import {
  EVENT_SECTIONS,
  EventCategoryId,
  GalleryPhoto,
} from '../data/schoolData';

interface EventsGalleryProps {
  onSelectPhoto: (photo: GalleryPhoto, collection: GalleryPhoto[]) => void;
}

type FilterValue = 'all' | EventCategoryId;

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Events' },
  { value: 'cultural', label: 'Cultural Day' },
  { value: 'career', label: 'Career Day' },
  { value: 'sports', label: 'Inter-House Sports' },
  { value: 'maths', label: 'Mathematics Award' },
  { value: 'campus', label: 'Campus & Graduation' },
];

function PhotoTile({
  photo,
  aspectClass,
  onClick,
}: {
  photo: GalleryPhoto;
  aspectClass: string;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View full-size photograph: ${photo.caption}`}
      className="group relative block w-full text-left rounded-lg overflow-hidden bg-stone-100 border border-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8367B]"
    >
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-stone-200`}>
        {failed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-stone-100 to-stone-200 text-stone-500">
            <ImageIcon className="w-7 h-7 mb-2 text-stone-400" />
            <span className="text-xs font-medium text-stone-600">
              {photo.categoryLabel}
            </span>
          </div>
        ) : (
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-[50%_18%] transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141B26]/75 via-[#141B26]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-3.5"
        >
          <span className="text-xs font-medium text-white line-clamp-2 pr-2">
            {photo.caption}
          </span>
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white/90 text-[#182230] shrink-0">
            <Expand className="w-4 h-4" />
          </span>
        </div>
      </div>
    </button>
  );
}

export default function EventsGallery({ onSelectPhoto }: EventsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const visibleSections =
    activeFilter === 'all'
      ? EVENT_SECTIONS
      : EVENT_SECTIONS.filter((section) => section.id === activeFilter);

  return (
    <section id="events" className="py-20 lg:py-28 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-stone-200">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#661D6B]">
              School Life &amp; Chronicles
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#182230]">
              Our Recent Events
            </h2>
            <p className="mt-3 text-base text-stone-600 leading-relaxed">
              Explore authentic moments from Cultural Day, Career Day, Inter-House Sports, the African Union Mathematics Award Day, and daily campus life. Select any photograph for a full-size view.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter school event galleries"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFEAE1] rounded-lg self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveFilter(tab.value)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8367B] ${
                    selected
                      ? 'bg-white text-[#182230] shadow-sm'
                      : 'text-stone-600 hover:text-[#182230]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Event Galleries */}
        <div className="mt-14 space-y-20">
          {visibleSections.map((section, idx) => (
            <div key={section.id} id={`event-${section.id}`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end mb-8">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-stone-500 uppercase tracking-[0.14em]">
                    <span className="text-[#D8367B] font-semibold tabular-nums">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{section.subtitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {section.photos.length} Photographs
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#182230]">
                    {section.title}
                  </h3>
                </div>

                <p className="lg:col-span-7 text-sm sm:text-base text-stone-600 leading-relaxed max-w-3xl">
                  {section.description}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {section.photos.map((photo) => (
                  <PhotoTile
                    key={photo.id}
                    photo={photo}
                    aspectClass={section.aspectClass}
                    onClick={() => onSelectPhoto(photo, section.photos)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
