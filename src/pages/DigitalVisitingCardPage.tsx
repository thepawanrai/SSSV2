import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Share2,
  Sun,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { useConsultation } from '../contexts/ConsultationContext';
import { trackConversionEvent } from '../utils/analytics';
import { SeoMeta } from '../components/seo/SeoMeta';
import { SocialLinksRow } from '../components/ui/SocialLinksRow';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';

const DEFAULT_GOOGLE_BUSINESS_URL = 'https://share.google/ZSp5bwl8pA0SdbkY3';

const SPECIALTIES = [
  { label: 'Residential Rooftop Solar', to: '/industries/housing' },
  { label: 'Commercial & Office Solar', to: '/industries/commercial-buildings' },
  { label: 'Industrial Solar Plants', to: '/industries/manufacturing' },
  { label: 'PM Surya Ghar 2.0 (2027)', to: '/pm-surya-ghar-yojana' },
  { label: 'On-Grid / Off-Grid / Hybrid', to: '/solar-solutions' },
  { label: 'Maintenance & Support', to: '/maintenance-support' },
];

export function DigitalVisitingCardPage() {
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();
  const { openConsultation } = useConsultation();
  const [copied, setCopied] = useState(false);

  const brandName = settings.brandName || BRAND_CONFIG.brandName;
  const contactEmail = settings.contactEmail || BRAND_CONFIG.contact.email;
  const googleBusinessUrl = settings.socialLinks.googleBusiness || DEFAULT_GOOGLE_BUSINESS_URL;
  const mapsQuery = encodeURIComponent(
    settings.googleMapsEmbedQuery ||
      'Satya Solar Solution, SF 003, Parsvnath Plaza, Vibhuti Khand, Lucknow 206010',
  );
  const headerLogo = settings.logoPath || '/images/logo-header.png';

  const handleSaveVCard = () => {
    const cleanPhone = settings.contactPhone.replace(/[^\d+]/g, '') || '+919889285285';
    const siteUrl = typeof window !== 'undefined' ? window.location.origin : 'https://satyasolarsolution.com';
    const cardUrl = typeof window !== 'undefined' ? window.location.href : `${siteUrl}/anand-yadav`;

    const vcardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${BRAND_CONFIG.founder.name}`,
      'N:Yadav;Anand;;;',
      `ORG:${brandName}`,
      'TITLE:Founder, CMD & CEO',
      `TEL;TYPE=CELL,VOICE:${cleanPhone}`,
      `EMAIL;TYPE=INTERNET,WORK:${contactEmail}`,
      `ADR;TYPE=WORK:;;SF 003, Parsvnath Plaza, Vibhuti Khund;Lucknow;Uttar Pradesh;206010;India`,
      `URL:${cardUrl}`,
      `NOTE:${brandName} - ${settings.tagline} (${googleBusinessUrl})`,
      'END:VCARD',
    ];

    const blob = new Blob([vcardLines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Anand-Yadav-Satya-Solar-Solution.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShareOrCopy = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${BRAND_CONFIG.founder.name} - ${brandName}`,
          text: `Digital Visiting Card for ${BRAND_CONFIG.founder.name}, Founder, CMD & CEO of ${brandName} (Lucknow).`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy if share sheet dismissed
      }
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <>
      <SeoMeta
        title="Anand Yadav - Digital Visiting Card | Satya Solar Solution"
        description="Connect directly with Anand Yadav, Founder, CMD & CEO of Satya Solar Solution in Lucknow. Call, WhatsApp, email support@satyasolarsolution.com, or save contact."
        canonicalPath="/anand-yadav"
      />

      <section className="py-10 sm:py-14 lg:py-16 bg-gradient-to-b from-[#EAF5EE]/60 via-[#F8FAFC] to-white dark:from-[#0B111C] dark:via-[#111827] dark:to-[#111827]">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          {/* Top Breadcrumb / Back Navigation */}
          <div className="flex items-center justify-between gap-3 mb-5 text-xs">
            <Link
              to="/about/leadership-team"
              className="inline-flex items-center gap-1.5 font-semibold text-[#164059] dark:text-[#CBD5E1] hover:text-[#217B3F] dark:hover:text-[#FBD40B] transition-colors"
            >
              <span>← Leadership Team</span>
            </Link>
            <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
              <Sun className="w-3.5 h-3.5 text-[#FBD40B]" aria-hidden="true" />
              <span>Digital Visiting Card</span>
            </span>
          </div>

          {/* Main Digital Visiting Card Container */}
          <div className="rounded-[28px] overflow-hidden bg-white dark:bg-[#263244] border border-slate-200/90 dark:border-slate-700 shadow-xl shadow-slate-900/5">
            {/* Hero Cover Banner */}
            <div className="relative bg-gradient-to-br from-[#102F42] via-[#164059] to-[#175E2E] px-6 pt-6 pb-16 text-white">
              <div
                className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#FBD40B]/15 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <Link
                  to="/"
                  className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm"
                >
                  <img
                    src={headerLogo}
                    alt={brandName}
                    className="h-7 w-auto object-contain"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => void handleShareOrCopy()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-[#FBD40B]" aria-hidden="true" />
                      <span>Share Card</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Profile Identity Overlap */}
            <div className="px-4 sm:px-6 pb-6 -mt-12 relative z-10">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FBD40B] to-[#E5BE00] p-1 shadow-lg">
                  <div className="w-full h-full rounded-full bg-[#102F42] text-white flex items-center justify-center font-display text-2xl font-extrabold tracking-tight border-2 border-white dark:border-[#263244]">
                    AY
                  </div>
                </div>

                <div className="mt-4 space-y-1">
                  <div className="inline-flex items-center gap-1.5 justify-center">
                    <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB] tracking-tight">
                      {BRAND_CONFIG.founder.name}
                    </h1>
                    <CheckCircle2
                      className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0"
                      aria-label="Verified Leadership Profile"
                    />
                  </div>
                  <p className="text-sm font-bold text-[#217B3F] dark:text-[#FDE45C]">
                    Founder, CMD &amp; CEO
                  </p>
                  <p className="text-sm font-semibold text-[#164059] dark:text-slate-200">
                    {brandName}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] pt-0.5">
                    {settings.tagline} · {BRAND_CONFIG.market}
                  </p>
                </div>

                {/* 1-Tap Quick Action Grid */}
                <div className="w-full grid grid-cols-4 gap-1.5 sm:gap-2.5 mt-6">
                  <a
                    href={getPhoneHref()}
                    onClick={() => trackConversionEvent('phone_click', { location: 'digital_card' })}
                    className="flex flex-col items-center justify-center gap-1.5 py-2.5 sm:py-3 px-1.5 sm:px-2 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 hover:border-[#FBD40B] transition-colors group"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#164059] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold text-[#164059] dark:text-[#F9FAFB]">
                      Call
                    </span>
                  </a>

                  <a
                    href={getWhatsappHref(
                      'Hello Anand Yadav / Satya Solar Solution, I found your Digital Visiting Card and would like to discuss a solar solution.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('whatsapp_click', { location: 'digital_card' })}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 hover:border-[#1FA855] transition-colors group"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#1FA855] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                      <WhatsAppIcon className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-[#164059] dark:text-[#F9FAFB]">
                      WhatsApp
                    </span>
                  </a>

                  <a
                    href={`mailto:${contactEmail}`}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 hover:border-[#FBD40B] transition-colors group"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#FBD40B] text-[#111827] flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold text-[#164059] dark:text-[#F9FAFB]">
                      Email
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleSaveVCard}
                    className="flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937] border border-slate-200/80 dark:border-slate-700 hover:border-[#217B3F] cursor-pointer transition-colors group"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#217B3F] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Download className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold text-[#164059] dark:text-[#F9FAFB]">
                      Save VCF
                    </span>
                  </button>
                </div>
              </div>

              {/* Primary Consultation CTA */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => openConsultation('Executive Consultation - Anand Yadav')}
                  className="w-full py-3.5 px-5 rounded-full bg-[#FBD40B] hover:bg-[#E5BE00] text-[#111827] font-bold text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <span>Book a Free Solar Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Direct Contact & Office Details */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700 space-y-3.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                  Direct Contact Details
                </h2>

                <a
                  href={getPhoneHref()}
                  onClick={() => trackConversionEvent('phone_click', { location: 'digital_card_list' })}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937] border border-slate-200/70 dark:border-slate-700 hover:border-[#FBD40B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#64748B] dark:text-[#CBD5E1]">Mobile &amp; WhatsApp</p>
                    <p className="text-sm font-bold font-mono-tabular text-[#164059] dark:text-[#F9FAFB]">
                      {settings.contactPhone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937] border border-slate-200/70 dark:border-slate-700 hover:border-[#FBD40B] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FBD40B] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#64748B] dark:text-[#CBD5E1]">Official Email</p>
                    <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] break-all">
                      {contactEmail}
                    </p>
                  </div>
                </a>

                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937] border border-slate-200/70 dark:border-slate-700 space-y-2.5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#FBD40B] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#64748B] dark:text-[#CBD5E1]">
                        Registered Office · {brandName}
                      </p>
                      <p className="text-xs leading-relaxed font-medium text-[#164059] dark:text-[#F9FAFB] mt-0.5">
                        {settings.officeAddress}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-0 sm:pl-7">
                    <a
                      href={googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#164059] text-white text-[11px] font-semibold hover:bg-[#102F42] transition-colors"
                    >
                      <span>Google Business Profile</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-600 text-[#164059] dark:text-[#F9FAFB] text-[11px] font-semibold hover:border-[#217B3F] transition-colors"
                    >
                      <Navigation className="w-3 h-3 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>

                <Link
                  to="/"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937] border border-slate-200/70 dark:border-slate-700 hover:border-[#217B3F] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Globe className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] text-[#64748B] dark:text-[#CBD5E1]">Official Website</p>
                      <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                        Explore {brandName}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
                </Link>
              </div>

              {/* Solar Solutions & Focus Areas */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700 space-y-3">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                    Solar Solutions &amp; Expertise
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SPECIALTIES.map((spec) => (
                    <Link
                      key={spec.to}
                      to={spec.to}
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#EAF5EE]/70 dark:bg-[#1F2937] text-xs font-semibold text-[#164059] dark:text-[#F9FAFB] hover:bg-[#FDE45C]/35 transition-colors"
                    >
                      <span>{spec.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#217B3F] dark:text-[#FBD40B] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Social Media Channels */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                    Connect With Us
                  </h2>
                  <p className="text-[11px] text-[#64748B] dark:text-[#CBD5E1] mt-0.5">
                    Facebook · Instagram · YouTube · Google · WhatsApp
                  </p>
                </div>
                <SocialLinksRow variant="footer" />
              </div>

              {/* Bottom Copy Card URL Bar */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => void handleShareOrCopy()}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#164059] dark:text-[#FBD40B] hover:underline cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#217B3F]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Card link copied to clipboard' : 'Copy Digital Card Link'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveVCard}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download Contact (.vcf)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
