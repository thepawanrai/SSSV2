import { Link, useParams } from 'react-router-dom';
import { INDUSTRIES } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { IndustryCard } from '../components/ui/Cards';
import { PrimaryButton, OutlineButton } from '../components/ui/Button';
import { SmartImage } from '../components/ui/SmartImage';

export function IndustriesOverviewPage() {
  return (
    <>
      <SeoMeta
        title="Industries We Serve - Solar Energy Across Sectors in Lucknow"
        description="Solar energy solutions for manufacturing, housing, hospitals, educational institutions, hotels, commercial buildings, and government PSUs."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Industries' }]}
        kicker="All Industries"
        title="Industries We Serve"
        subtitle="Sector-specific solar photovoltaic engineering built around daytime demand profiles and reliability standards."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <IndustryCard
              key={industry.slug}
              name={industry.name}
              summary={industry.summary}
              image={industry.image}
              to={`/industries/${industry.slug}`}
            />
          ))}
        </div>
      </section>
    </>
  );
}

export function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openConsultation } = useConsultation();
  const industry = INDUSTRIES.find((item) => item.slug === slug) ?? INDUSTRIES[0];

  return (
    <>
      <SeoMeta
        title={`${industry.name} Solar Solutions in Lucknow`}
        description={`${industry.summary} Tailored solar solutions for ${industry.name} by Satya Solar Solution in Lucknow, Uttar Pradesh.`}
      />
      <PageBanner
        breadcrumbs={[
          { label: 'Industries', to: '/industries' },
          { label: industry.name },
        ]}
        kicker="Industry Solution"
        title={`Solar for ${industry.name}`}
        subtitle={industry.summary}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2">
              <h2 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                Typical Sector Power Challenges
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                {industry.challenges}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700 space-y-2">
              <h2 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                Satya Solar Solution Engineering Approach
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#164059]/85 dark:text-[#CBD5E1]">
                {industry.solarApproach}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
              <PrimaryButton onClick={() => openConsultation(`Solar for ${industry.name}`)} className="w-full sm:w-auto">
                Discuss {industry.name} Solar Project
              </PrimaryButton>
              <OutlineButton to="/industries" className="w-full sm:w-auto">Explore Other Industries</OutlineButton>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
              <SmartImage
                src={industry.image}
                alt={`${industry.name} rooftop solar installation`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mb-3">
                Other Sectors We Serve
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold">
                {INDUSTRIES.filter((i) => i.slug !== industry.slug).map((other) => (
                  <Link
                    key={other.slug}
                    to={`/industries/${other.slug}`}
                    className="text-[#217B3F] dark:text-[#63A838] hover:underline"
                  >
                    {other.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
