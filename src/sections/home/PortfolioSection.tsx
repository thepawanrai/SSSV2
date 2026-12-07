import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { PORTFOLIO_TEMPLATES } from '../../data/siteContent';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { SmartImage } from '../../components/ui/SmartImage';
import { Reveal } from '../../components/ui/Motion';

const CATEGORIES = [
  'All',
  'Residential',
  'Commercial',
  'Industrial',
  'Agricultural',
  'Institutional',
  'Government',
] as const;

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_TEMPLATES
      : PORTFOLIO_TEMPLATES.filter((p) => p.category === activeCategory);

  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              kicker="Project Showcase Templates"
              title="Portfolio"
              subtitle="Structured project gallery prepared for verified installations across residential, commercial, industrial, agricultural, institutional, and government sectors."
            />
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open Full Portfolio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Interactive Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-[#1F2937] rounded-2xl sm:rounded-full w-full sm:w-fit max-w-full"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#102F42] text-white dark:bg-[#FBD40B] dark:text-[#111827] shadow-xs'
                    : 'text-[#64748B] dark:text-[#CBD5E1] hover:text-[#164059] dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 65}>
              <article className="group h-full bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700/70 rounded-[26px] overflow-hidden flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#FBD40B] hover:shadow-xl hover:shadow-slate-900/5">
                <div className="solor-image-shine aspect-[4/3] w-full bg-[#EAF5EE] dark:bg-[#1F2937]">
                  <SmartImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#217B3F] dark:text-[#63A838] font-bold mb-2">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.systemType}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] flex items-center gap-1.5 mb-3">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{project.location}</span>
                  </p>
                  <p className="text-sm text-[#64748B] dark:text-[#CBD5E1] mb-5 flex-1">
                    {project.statusNote}
                  </p>
                  <Link
                    to={`/portfolio/${project.id}`}
                    className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700/60 text-sm font-bold text-[#164059] dark:text-[#FBD40B]"
                  >
                    <span>View Template</span>
                    <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-[#1F2937] group-hover:bg-[#FBD40B] text-[#164059] flex items-center justify-center transition-colors duration-300">
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
