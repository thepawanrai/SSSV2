import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SOLAR_SOLUTIONS } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { PrimaryButton, OutlineButton } from '../components/ui/Button';
import { SmartImage } from '../components/ui/SmartImage';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';

export function SolarSolutionsOverviewPage() {
  return (
    <>
      <SeoMeta
        title="Solar Solutions - On-Grid, Off-Grid & Hybrid Systems"
        description="Compare On-Grid, Off-Grid, and Hybrid solar PV architectures engineered for homes, offices, farms, and industries in Lucknow."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Solar Solutions' }]}
        kicker="Technical Architectures"
        title="Solar Solutions"
        subtitle="Select the system topology aligned with your grid stability, backup needs, and energy goals."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SOLAR_SOLUTIONS.map((sol) => (
            <article
              key={sol.slug}
              className="bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto min-h-[240px]">
                <SmartImage
                  src={sol.image}
                  alt={sol.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {sol.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {sol.description}
                  </p>
                  <p className="mt-3 text-xs font-mono-tabular text-[#217B3F] dark:text-[#63A838] bg-[#EAF5EE] dark:bg-[#1F2937] px-3 py-2 rounded-lg">
                    Flow: {sol.architectureSummary}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-700">
                  <span className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                    <strong className="text-[#164059] dark:text-white">Ideal for:</strong>{' '}
                    {sol.idealApplication}
                  </span>
                  <Link
                    to={`/solar-solutions/${sol.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function SolarSolutionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { openConsultation } = useConsultation();
  const solution = SOLAR_SOLUTIONS.find((s) => s.slug === slug) ?? SOLAR_SOLUTIONS[0];

  return (
    <>
      <SeoMeta
        title={`${solution.title} in Lucknow`}
        description={`${solution.intro} Customized ${solution.title} installation and technical assistance in Lucknow by Satya Solar Solution.`}
      />
      <PageBanner
        breadcrumbs={[
          { label: 'Solar Solutions', to: '/solar-solutions' },
          { label: solution.shortName },
        ]}
        kicker="Solar Architecture"
        title={solution.title}
        subtitle={solution.intro}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-bold text-[#164059] dark:text-[#F9FAFB]">
              How {solution.shortName} Works
            </h2>
            <p className="text-base leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
              {solution.description}
            </p>

            <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700">
              <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1">
                System Flow
              </p>
              <p className="font-mono-tabular text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]">
                {solution.architectureSummary}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-3">
                Key Advantages
              </h3>
              <ul className="space-y-2.5">
                {solution.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#164059] dark:text-slate-200"
                  >
                    <Check
                      className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <PrimaryButton onClick={() => openConsultation(solution.title)} className="w-full sm:w-auto">
                Request Site Visit for {solution.shortName}
              </PrimaryButton>
              <OutlineButton
                href={`https://wa.me/919889285285?text=${encodeURIComponent(
                  `Hello Satya Solar Solution, I would like to know more about ${solution.title}. Please assist me.`,
                )}`}
                className="w-full sm:w-auto"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1FA855] shrink-0" />
                <span>WhatsApp Our Solar Expert</span>
              </OutlineButton>
              <OutlineButton to="/solar-solutions" className="w-full sm:w-auto">Compare All Systems</OutlineButton>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
              <SmartImage
                src={solution.image}
                alt={solution.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-3">
              <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                Ideal Applications
              </h3>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                {solution.idealApplication}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
