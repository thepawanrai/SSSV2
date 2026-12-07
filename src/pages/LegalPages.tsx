import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { PrimaryButton } from '../components/ui/Button';

export function LegalOverviewPage() {
  const { settings } = useSiteSettings();
  return (
    <>
      <SeoMeta
        title="Legal Information"
        description={`Corporate legal information, privacy policy, terms & conditions, and cancellation policy for ${settings.brandName}.`}
      />
      <PageBanner
        breadcrumbs={[{ label: 'Legal' }]}
        kicker="Corporate Governance"
        title="Legal Information"
        subtitle={`Official corporate disclosures and policy links for ${settings.brandName}.`}
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-3 text-sm text-[#64748B] dark:text-[#CBD5E1]">
            <p>
              <strong className="text-[#164059] dark:text-white">Brand Name:</strong>{' '}
              {settings.brandName}
            </p>
            <p>
              <strong className="text-[#164059] dark:text-white">Registered Office:</strong>{' '}
              {settings.officeAddress}
            </p>
            <p>
              <strong className="text-[#164059] dark:text-white">Contact:</strong>{' '}
              {settings.contactPhone}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/privacy-policy"
              className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 font-semibold text-sm text-[#217B3F] dark:text-[#63A838] hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 font-semibold text-sm text-[#217B3F] dark:text-[#63A838] hover:underline"
            >
              Terms & Conditions
            </Link>
            <Link
              to="/cancellation-policy"
              className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 font-semibold text-sm text-[#217B3F] dark:text-[#63A838] hover:underline"
            >
              Cancellation Policy
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function LegalDocumentLayout({
  slug,
  title,
  description,
  defaultSections,
}: {
  slug: string;
  title: string;
  description: string;
  defaultSections: { heading: string; body: string }[];
}) {
  const [sections, setSections] = useState(defaultSections);
  const [dates, setDates] = useState<{ effectiveDate?: string; lastUpdatedDate?: string }>({
    effectiveDate: '2026-12-01',
    lastUpdatedDate: '2026-12-01',
  });

  useEffect(() => {
    fetch(`/api/v1/pages/${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.page) {
          if (Array.isArray(d.page.sections) && d.page.sections.length > 0) {
            setSections(d.page.sections);
          }
          setDates({
            effectiveDate: d.page.effectiveDate || '2026-12-01',
            lastUpdatedDate: d.page.lastUpdatedDate || '2026-12-01',
          });
        }
      })
      .catch(() => {});
  }, [slug]);

  return (
    <>
      <SeoMeta title={title} description={description} />
      <PageBanner
        breadcrumbs={[{ label: 'Legal', to: '/legal' }, { label: title }]}
        kicker="Policy Document"
        title={title}
        subtitle={description}
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap gap-4 text-xs text-[#64748B] dark:text-[#CBD5E1]">
            <span>
              <strong>Effective Date:</strong> {dates.effectiveDate}
            </span>
            <span>
              <strong>Last Updated:</strong> {dates.lastUpdatedDate}
            </span>
          </div>
          {sections.map((sec) => (
            <div
              key={sec.heading}
              className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <h2 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                {sec.heading}
              </h2>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      slug="privacy-policy"
      title="Privacy Policy"
      description="How Satya Solar Solution handles enquiry details submitted through our website."
      defaultSections={[
        {
          heading: '1. Information Collected',
          body: 'When you request a solar consultation, calculator quote, maintenance ticket, or job application, we collect only the contact and site information you voluntarily submit.',
        },
        {
          heading: '2. Use of Information',
          body: 'Submitted contact details are used solely to coordinate site assessments, technical proposals, and requested customer support in Lucknow and Uttar Pradesh.',
        },
        {
          heading: '3. Legal Review Notice',
          body: 'This policy template is editable in the Admin CMS and should be reviewed by counsel prior to commercial publication.',
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <LegalDocumentLayout
      slug="terms-and-conditions"
      title="Terms & Conditions"
      description="General terms governing use of the Satya Solar Solution informational website."
      defaultSections={[
        {
          heading: '1. Informational Content & Estimates',
          body: 'All website content and calculator outputs are provided for indicative informational guidance. Final engineering specifications, pricing, and timelines are governed exclusively by signed written proposals.',
        },
        {
          heading: '2. Electricity Savings Disclaimer',
          body: 'Actual electricity bills and savings depend on electricity consumption, system capacity, tariffs, applicable regulations and other factors. Zero billing is not guaranteed.',
        },
      ]}
    />
  );
}

export function CancellationPolicyPage() {
  return (
    <LegalDocumentLayout
      slug="cancellation-policy"
      title="Cancellation Policy"
      description="Project booking and site-survey cancellation guidelines for Satya Solar Solution."
      defaultSections={[
        {
          heading: '1. Site Visit Bookings',
          body: 'Free site visit appointments in Lucknow may be rescheduled or cancelled prior to the scheduled visit by calling +91 9889285285.',
        },
        {
          heading: '2. Confirmed Project Orders',
          body: 'Cancellation terms for confirmed EPC contracts, procurement milestones, and custom structural fabrication are specified in each signed project agreement.',
        },
      ]}
    />
  );
}

export function NotFoundPage() {
  return (
    <>
      <SeoMeta
        title="Page Not Found"
        description="The requested page could not be found on Satya Solar Solution."
      />
      <section className="py-20 lg:py-28 text-center px-4">
        <div className="max-w-lg mx-auto space-y-5">
          <p className="font-mono-tabular text-sm font-bold text-[#217B3F] dark:text-[#63A838]">
            404
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
            Page Not Found
          </h1>
          <p className="text-base text-[#64748B] dark:text-[#CBD5E1]">
            The page you are looking for does not exist or may have moved.
          </p>
          <div className="pt-2">
            <PrimaryButton to="/">Return to Homepage</PrimaryButton>
          </div>
        </div>
      </section>
    </>
  );
}
