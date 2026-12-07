import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ExternalLink, ShieldCheck } from 'lucide-react';
import { SOLAR_PARTNER_SHOWCASE, TESTIMONIAL_TEMPLATES } from '../../data/siteContent';
import { TestimonialCard } from '../../components/ui/Cards';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Motion';

interface RemoteTestimonial {
  _id: string;
  clientName: string;
  roleOrLocality?: string;
  segment: string;
  quote: string;
}

interface RemotePartner {
  _id: string;
  name: string;
  category: string;
  logoUrl?: string;
  websiteUrl?: string;
  description?: string;
}

export function TestimonialsAndPartnersSection() {
  const [testimonials, setTestimonials] = useState<RemoteTestimonial[]>([]);
  const [partners, setPartners] = useState<RemotePartner[]>([]);

  useEffect(() => {
    fetch('/api/v1/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.items) && data.items.length > 0) {
          setTestimonials(data.items.slice(0, 6));
        }
      })
      .catch(() => {});

    fetch('/api/v1/partners')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.items) && data.items.length > 0) {
          setPartners(data.items.slice(0, 8));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      {/* HAPPY CUSTOMERS / TESTIMONIALS */}
      <section
        id="testimonials"
        className="py-12 sm:py-16 lg:py-24 overflow-x-clip bg-[#F8FAFC] dark:bg-[#1F2937] border-t border-slate-200/70 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                kicker="Happy Customers"
                title="Happy Customers & Client Testimonials"
                subtitle="Feedback from residential homeowners, commercial enterprises, and industrial facilities across Lucknow and Uttar Pradesh."
              />
              <Link
                to="/testimonials"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap shrink-0"
              >
                <span>View All Testimonials</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {testimonials.length > 0
              ? testimonials.map((t, idx) => (
                  <Reveal
                    key={t._id}
                    delayMs={idx * 70}
                    className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex"
                  >
                    <TestimonialCard
                      badgeLabel="Happy Customer"
                      clientName={t.clientName}
                      segment={t.segment || 'Solar Client'}
                      quotePlaceholder={t.quote}
                      attributionPlaceholder={
                        t.roleOrLocality || 'Lucknow, Uttar Pradesh'
                      }
                    />
                  </Reveal>
                ))
              : TESTIMONIAL_TEMPLATES.map((t, idx) => (
                  <Reveal
                    key={t.id}
                    delayMs={idx * 70}
                    className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex"
                  >
                    <TestimonialCard
                      badgeLabel="Happy Customer"
                      clientName={t.clientName}
                      image={t.image}
                      slotTitle={t.slotTitle}
                      segment={t.segment}
                      quotePlaceholder={t.quotePlaceholder}
                      attributionPlaceholder={t.attributionPlaceholder}
                    />
                  </Reveal>
                ))}
          </div>
        </div>
      </section>

      {/* SOLAR COMPANY PARTNERS */}
      <section
        id="partners"
        className="py-12 sm:py-16 lg:py-24 overflow-x-clip bg-white dark:bg-[#111827] border-t border-slate-200/70 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                kicker="Solar Company Partners"
                title="Our Solar Technology & Brand Partners"
                subtitle="We work alongside leading solar panel, inverter, battery storage, and financing companies to deliver dependable installations."
              />
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  to="/partners"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#164059] dark:text-[#FBD40B] hover:underline whitespace-nowrap"
                >
                  <span>View Partner Directory</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/become-a-channel-partner"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#63A838] hover:underline whitespace-nowrap"
                >
                  <span>Become a Channel Partner</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {partners.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {partners.map((partner, idx) => (
                <Reveal key={partner._id} delayMs={idx * 70}>
                  <article className="h-full rounded-[24px] border border-slate-200/80 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#263244] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#FBD40B] hover:shadow-lg hover:shadow-slate-900/5">
                    <div>
                      <div className="h-14 mb-4 flex items-center justify-between gap-3">
                        {partner.logoUrl ? (
                          <img
                            src={partner.logoUrl}
                            alt={partner.name}
                            className="max-h-12 w-auto object-contain"
                          />
                        ) : (
                          <span className="w-11 h-11 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                            <Building2 className="w-5 h-5" aria-hidden="true" />
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#217B3F] dark:text-[#63A838]">
                          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{partner.category}</span>
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {partner.name}
                      </h3>
                      {partner.description ? (
                        <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                          {partner.description}
                        </p>
                      ) : null}
                    </div>
                    {partner.websiteUrl ? (
                      <a
                        href={partner.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-700 inline-flex items-center gap-1.5 text-xs font-semibold text-[#164059] dark:text-[#FBD40B] hover:underline"
                      >
                        <span>Visit Partner Website</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SOLAR_PARTNER_SHOWCASE.map((slot, idx) => (
                <Reveal key={slot.id} delayMs={idx * 70}>
                  <article className="h-full rounded-[24px] border border-slate-200/80 dark:border-slate-700 bg-[#F8FAFC] dark:bg-[#263244] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#FBD40B] hover:shadow-lg hover:shadow-slate-900/5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="w-11 h-11 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                          <Building2 className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold text-[#217B3F] dark:text-[#63A838]">
                          {slot.category}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                        {slot.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                        {slot.focus}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-200/70 dark:border-slate-700 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#64748B] dark:text-[#CBD5E1]">
                        {slot.statusLabel}
                      </span>
                      <Link
                        to="/partners"
                        className="text-xs font-bold text-[#164059] dark:text-[#FBD40B] hover:underline"
                      >
                        Details
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
