import { Breadcrumbs, type BreadcrumbItem } from '../ui/Breadcrumbs';

interface PageBannerProps {
  breadcrumbs: BreadcrumbItem[];
  kicker?: string;
  title: string;
  subtitle?: string;
}

export function PageBanner({ breadcrumbs, kicker, title, subtitle }: PageBannerProps) {
  return (
    <section className="bg-white dark:bg-[#111827] border-b border-slate-200/80 dark:border-slate-800 py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />
        {kicker ? (
          <p className="text-xs font-semibold tracking-wider text-[#217B3F] dark:text-[#63A838] mb-2">
            {kicker}
          </p>
        ) : null}
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#164059] dark:text-[#F9FAFB] max-w-4xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#64748B] dark:text-[#CBD5E1] max-w-3xl">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
