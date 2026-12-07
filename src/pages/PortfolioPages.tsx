import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Building2, Camera, MapPin, Video } from 'lucide-react';
import {
  GENERATED_ASSETS,
  PORTFOLIO_TEMPLATES,
  TESTIMONIAL_TEMPLATES,
} from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { TestimonialCard } from '../components/ui/Cards';
import { Modal } from '../components/ui/Modal';
import { PrimaryButton, OutlineButton } from '../components/ui/Button';
import { SmartImage } from '../components/ui/SmartImage';

const PORTFOLIO_CATEGORIES = [
  'All',
  'Residential',
  'Commercial',
  'Industrial',
  'Agricultural',
  'Institutional',
  'Government',
] as const;

export function PortfolioListingPage() {
  const [filter, setFilter] = useState<(typeof PORTFOLIO_CATEGORIES)[number]>('All');
  const [remoteItems, setRemoteItems] = useState<
    Array<{
      _id: string;
      slug: string;
      title: string;
      category: string;
      location: string;
      systemType: string;
      systemCapacityKw?: string;
      description?: string;
      images?: string[];
    }>
  >([]);

  useEffect(() => {
    fetch('/api/v1/portfolio')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setRemoteItems(d.items);
      })
      .catch(() => {});
  }, []);

  const hasVerifiedRemote = remoteItems.length > 0;
  const items = hasVerifiedRemote
    ? filter === 'All'
      ? remoteItems
      : remoteItems.filter((item) => item.category === filter)
    : filter === 'All'
      ? PORTFOLIO_TEMPLATES
      : PORTFOLIO_TEMPLATES.filter((item) => item.category === filter);

  return (
    <>
      <SeoMeta
        title="Solar Project Portfolio"
        description="Explore verified solar projects and category-organized installation showcases across Lucknow and Uttar Pradesh."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Portfolio' }]}
        kicker="Project Repository"
        title="Solar Portfolio"
        subtitle={
          hasVerifiedRemote
            ? 'Verified solar installations completed by Satya Solar Solution.'
            : 'Category-organized showcase templates prepared for verified project case studies across Lucknow and Uttar Pradesh.'
        }
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-[#1F2937] rounded-xl w-full sm:w-fit max-w-full mb-8">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-white dark:bg-[#263244] text-[#164059] dark:text-[#FBD40B] shadow-xs'
                    : 'text-[#64748B] dark:text-[#CBD5E1] hover:text-[#164059] dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((project) => {
              const slugOrId = 'slug' in project ? project.slug : project.id;
              const img =
                'images' in project && project.images?.[0]
                  ? project.images[0]
                  : 'image' in project
                    ? project.image
                    : GENERATED_ASSETS.heroSolarRooftop;
              const note =
                'description' in project && project.description
                  ? project.description
                  : 'statusNote' in project
                    ? project.statusNote
                    : '';

              return (
                <article
                  key={slugOrId}
                  className="bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#EAF5EE] dark:bg-[#1F2937]">
                    <SmartImage src={img} alt={project.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-1.5">
                      {project.category} · {project.systemType}
                    </p>
                    <h2 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mb-2">
                      {project.title}
                    </h2>
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] flex items-center gap-1.5 mb-3">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{project.location}</span>
                    </p>
                    <p className="text-sm text-[#64748B] dark:text-[#CBD5E1] mb-4 flex-1">{note}</p>
                    <Link
                      to={`/portfolio/${slugOrId}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#164059] dark:text-[#FBD40B] hover:underline"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export function PortfolioDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { openConsultation } = useConsultation();
  const fallback = PORTFOLIO_TEMPLATES.find((p) => p.id === id) ?? PORTFOLIO_TEMPLATES[0];
  const [project, setProject] = useState<{
    title: string;
    category: string;
    location: string;
    systemType: string;
    systemCapacityKw?: string;
    completionDate?: string;
    description: string;
    image: string;
  }>({
    title: fallback.title,
    category: fallback.category,
    location: fallback.location,
    systemType: fallback.systemType,
    description: fallback.statusNote,
    image: fallback.image,
  });

  useEffect(() => {
    if (!id) return;
    fetch(`/api/v1/portfolio/${encodeURIComponent(id)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.item) {
          setProject({
            title: d.item.title,
            category: d.item.category,
            location: d.item.location,
            systemType: d.item.systemType,
            systemCapacityKw: d.item.systemCapacityKw,
            completionDate: d.item.completionDate,
            description: d.item.description || '',
            image: d.item.images?.[0] || fallback.image,
          });
        }
      })
      .catch(() => {});
  }, [id, fallback.image]);

  return (
    <>
      <SeoMeta title={project.title} description={`${project.title} in ${project.location}`} />
      <PageBanner
        breadcrumbs={[
          { label: 'Portfolio', to: '/portfolio' },
          { label: project.category },
        ]}
        kicker={`${project.category} Project`}
        title={project.title}
        subtitle={project.description}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
            <SmartImage src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">Category</p>
              <p className="mt-1 text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                {project.category}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">System Type / Capacity</p>
              <p className="mt-1 text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                {project.systemType}
                {project.systemCapacityKw ? ` (${project.systemCapacityKw})` : ''}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">Location</p>
              <p className="mt-1 text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                {project.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <PrimaryButton onClick={() => openConsultation(`${project.category} Solar`)}>
              Plan a Similar Project
            </PrimaryButton>
            <OutlineButton to="/portfolio">Back to Portfolio</OutlineButton>
          </div>
        </div>
      </section>
    </>
  );
}

export function TestimonialsPage() {
  const [remote, setRemote] = useState<
    Array<{ _id: string; clientName: string; roleOrLocality: string; segment: string; quote: string }>
  >([]);

  useEffect(() => {
    fetch('/api/v1/testimonials')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setRemote(d.items);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoMeta
        title="Client Testimonials"
        description="Verified customer reviews for Satya Solar Solution residential, commercial, and industrial solar installations in Lucknow."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Testimonials' }]}
        kicker="Customer Feedback"
        title="Client Testimonials"
        subtitle={
          remote.length > 0
            ? 'Approved feedback from verified Satya Solar Solution clients.'
            : 'Stories and feedback from happy homeowners and businesses powered by Satya Solar Solution.'
        }
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-6">
          {remote.length > 0
            ? remote.map((t) => (
                <article
                  key={t._id}
                  className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] mb-3">
                      {t.segment}
                    </p>
                    <p className="text-sm leading-relaxed text-[#164059] dark:text-slate-200">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700">
                    <p className="text-sm font-bold text-[#164059] dark:text-white">
                      {t.clientName}
                    </p>
                    {t.roleOrLocality ? (
                      <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                        {t.roleOrLocality}
                      </p>
                    ) : null}
                  </div>
                </article>
              ))
            : TESTIMONIAL_TEMPLATES.map((t) => (
                <div
                  key={t.id}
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
                </div>
              ))}
        </div>
      </section>
    </>
  );
}

export function PartnersPage() {
  const [partners, setPartners] = useState<
    Array<{ _id: string; name: string; category: string; logoUrl?: string; description?: string }>
  >([]);

  useEffect(() => {
    fetch('/api/v1/partners')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setPartners(d.items);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoMeta
        title="Technology & Channel Partners"
        description="Verified technology, manufacturing, product, financial, service, and strategic partners of Satya Solar Solution."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Partners' }]}
        kicker="Ecosystem & Alliances"
        title="Partners"
        subtitle="Satya Solar Solution publishes only verified Technology, Manufacturing, Product, Financial, Service, and Strategic partners."
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {partners.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {partners.map((p) => (
                <div
                  key={p._id}
                  className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  {p.logoUrl ? (
                    <img
                      src={p.logoUrl}
                      alt={p.name}
                      className="h-12 w-auto object-contain mb-2"
                    />
                  ) : null}
                  <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                    {p.category} Partner
                  </p>
                  <h2 className="text-base font-bold text-[#164059] dark:text-white">{p.name}</h2>
                  {p.description ? (
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">{p.description}</p>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((slot) => (
                <div
                  key={slot}
                  className="p-8 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#263244] flex flex-col items-center justify-center text-center"
                >
                  <Building2 className="w-8 h-8 text-[#217B3F] dark:text-[#63A838] mb-3" aria-hidden="true" />
                  <h2 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                    Verified Partner Slot 0{slot}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-[#CBD5E1]">
                    Reserved for verified partner branding published from Admin CMS.
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="p-8 rounded-2xl bg-slate-50/70 dark:bg-[#1F2937] border border-[#FBD40B]/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                Interested in Partnering with Satya Solar Solution?
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Explore our channel partner collaboration program across Uttar Pradesh.
              </p>
            </div>
            <PrimaryButton to="/become-a-channel-partner">
              Become a Channel Partner
            </PrimaryButton>
          </div>
        </div>
      </section>
    </>
  );
}

export function GalleryPage() {
  const defaultImages = [
    { title: 'Architectural Rooftop Solar Array', category: 'Installations', mediaType: 'image', url: GENERATED_ASSETS.heroSolarRooftop },
    { title: 'Residential Villa Solar Installation', category: 'Residential', mediaType: 'image', url: GENERATED_ASSETS.residentialSolar },
    { title: 'Commercial Office Terrace PV Array', category: 'Commercial', mediaType: 'image', url: GENERATED_ASSETS.commercialSolar },
    { title: 'Industrial Factory Rooftop Plant', category: 'Industrial', mediaType: 'image', url: GENERATED_ASSETS.industrialSolar },
    { title: 'Agricultural Solar Irrigation Array', category: 'Agricultural', mediaType: 'image', url: GENERATED_ASSETS.agriculturalSolar },
    { title: 'Hybrid Inverter & Battery Storage Setup', category: 'Systems', mediaType: 'image', url: GENERATED_ASSETS.solutionSolarSystem },
  ];

  const [items, setItems] = useState(defaultImages);
  const [lightbox, setLightbox] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    fetch('/api/v1/gallery')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items) && d.items.length > 0) {
          setItems(d.items);
        }
      })
      .catch(() => {});
  }, []);

  const imageItems = items.filter((i) => i.mediaType !== 'video');
  const videoItems = items.filter((i) => i.mediaType === 'video');

  return (
    <>
      <SeoMeta
        title="Photo & Video Gallery"
        description="Visual showcase of solar PV systems, inverters, residential rooftops, and industrial solar arrays at Satya Solar Solution."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Gallery' }]}
        kicker="Visual Media"
        title="Photo & Video Gallery"
        subtitle="Click any installation photograph to view in full-screen lightbox."
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mb-5">
              <Camera className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              <span>Solar Installation Imagery</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {imageItems.map((item) => (
                <button
                  key={`${item.title}-${item.url}`}
                  type="button"
                  onClick={() => setLightbox({ title: item.title, url: item.url })}
                  className="text-left bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden hover:border-[#FBD40B] cursor-pointer transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <SmartImage
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#217B3F] dark:text-[#63A838] font-semibold">
                      {item.category}
                    </p>
                    <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mt-0.5">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mb-5">
              <Video className="w-4 h-4 text-[#FBD40B]" aria-hidden="true" />
              <span>Video Showcases</span>
            </div>
            {videoItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {videoItems.map((vid) => (
                  <div
                    key={vid.url}
                    className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
                  >
                    <p className="text-sm font-bold text-[#164059] dark:text-white">{vid.title}</p>
                    <a
                      href={vid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline"
                    >
                      Open Video Link
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-[#64748B] dark:text-[#CBD5E1]">
                Video walkthrough links managed in Admin Gallery CMS will display here.
              </div>
            )}
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        title={lightbox?.title || 'Gallery Preview'}
      >
        {lightbox ? (
          <img
            src={lightbox.url}
            alt={lightbox.title}
            className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
          />
        ) : null}
      </Modal>
    </>
  );
}
