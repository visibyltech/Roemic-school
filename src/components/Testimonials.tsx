import { TESTIMONIALS } from '../data/schoolData';

export default function Testimonials() {
  const featured = TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[1];
  const supporting = TESTIMONIALS.filter((t) => t.id !== featured.id);

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-white border-y border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8367B]">
            Parent Voices
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#182230]">
            Testimonials
          </h2>
          <p className="mt-3 text-base text-stone-600 leading-relaxed">
            Reflections from families whose children have grown in academics, character, and confidence at Roemic Group of Schools.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Featured Long-Form Family Story */}
          <article className="lg:col-span-7 p-8 sm:p-10 rounded-lg bg-[#FDF6FA] border border-[#F2D7E5] flex flex-col justify-between">
            <div>
              <span
                aria-hidden="true"
                className="font-serif text-5xl leading-none text-[#D8367B] select-none block"
              >
                “
              </span>
              <blockquote className="mt-3 text-base sm:text-[17px] text-[#182230] leading-[1.8] font-normal">
                {featured.quote}
              </blockquote>
            </div>

            <footer className="mt-8 pt-6 border-t border-[#EED0DF] flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-serif text-lg font-bold text-[#182230]">
                  {featured.family}
                </p>
                <p className="text-xs text-[#661D6B] font-medium">
                  {featured.subtitle}
                </p>
              </div>
            </footer>
          </article>

          {/* Supporting Family Testimonials */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {supporting.map((item) => (
              <article
                key={item.id}
                className="flex-1 p-8 rounded-lg bg-[#FBF9F5] border border-stone-200 flex flex-col justify-between"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="font-serif text-4xl leading-none text-[#661D6B] select-none block"
                  >
                    “
                  </span>
                  <blockquote className="mt-2 text-sm sm:text-base text-stone-700 leading-[1.75]">
                    {item.quote}
                  </blockquote>
                </div>

                <footer className="mt-6 pt-5 border-t border-stone-200">
                  <p className="font-serif text-lg font-bold text-[#182230]">
                    {item.family}
                  </p>
                  <p className="text-xs text-stone-500 font-medium">
                    {item.subtitle}
                  </p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
