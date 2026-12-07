import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { MAIN_NAVIGATION, type NavItem } from '../../config/navigation';
import { useConsultation } from '../../contexts/ConsultationContext';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { trackConversionEvent } from '../../utils/analytics';
import { BrandWordmark } from './BrandWordmark';
import { PrimaryButton } from '../ui/Button';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function Header() {
  const { openConsultation } = useConsultation();
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const handleToggleMobileExpand = (label: string) => {
    setMobileExpanded((prev) => (prev === label ? null : label));
  };

  const renderDesktopItem = (item: NavItem) => {
    const hasChildren = Boolean(item.children && item.children.length > 0);

    if (!hasChildren) {
      return (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `text-[14px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
              isActive
                ? 'text-[#217B3F] dark:text-[#63A838] border-[#FBD40B]'
                : 'text-[#164059] dark:text-[#CBD5E1] border-transparent hover:text-[#217B3F] dark:hover:text-[#F9FAFB]'
            }`
          }
        >
          {item.label}
        </NavLink>
      );
    }

    return (
      <div
        key={item.to}
        className="relative"
        onMouseEnter={() => setOpenDropdown(item.label)}
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <div className="flex items-center">
          <NavLink
            to={item.to}
            onClick={() => setOpenDropdown(null)}
            className={({ isActive }) =>
              `inline-flex items-center gap-1 text-[14px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#217B3F] dark:text-[#63A838] border-[#FBD40B]'
                  : 'text-[#164059] dark:text-[#CBD5E1] border-transparent hover:text-[#217B3F] dark:hover:text-[#F9FAFB]'
              }`
            }
          >
            {item.label}
            <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
          </NavLink>
        </div>

        {openDropdown === item.label ? (
          <div className="absolute left-0 top-full pt-1.5 w-64 z-50">
            <div className="bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg py-2">
              {item.children?.map((sub) => (
                <Link
                  key={sub.to}
                  to={sub.to}
                  onClick={() => setOpenDropdown(null)}
                  className="block px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-[#1F2937] transition-colors"
                >
                  <span className="block text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]">
                    {sub.label}
                  </span>
                  {sub.description ? (
                    <span className="block text-xs text-[#64748B] dark:text-[#CBD5E1] mt-0.5 line-clamp-2">
                      {sub.description}
                    </span>
                  ) : null}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <>
      {/* Top Contact Utility Bar - Call & WhatsApp Only (Desktop Only) */}
      <div className="hidden lg:block bg-[#102F42] dark:bg-[#0B111C] text-slate-200 border-b border-[#164059]/70 text-xs">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href={getPhoneHref()}
            onClick={() => trackConversionEvent('phone_click', { location: 'top_header' })}
            className="inline-flex items-center gap-1.5 text-white hover:text-[#FDE45C] transition-colors font-medium min-h-[28px] whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#FBD40B] shrink-0" aria-hidden="true" />
            <span className="text-slate-300">Call:</span>
            <span className="font-mono-tabular font-semibold">{settings.contactPhone}</span>
          </a>

          <a
            href={getWhatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('whatsapp_click', { location: 'top_header' })}
            className="inline-flex items-center gap-1.5 text-white hover:text-[#4ADE80] transition-colors font-medium min-h-[28px] whitespace-nowrap"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
            <span className="text-slate-200">WhatsApp</span>
            <span className="hidden sm:inline font-mono-tabular font-semibold">
              : {settings.contactPhone}
            </span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-8">
        {/* Left: Brand Wordmark */}
        <BrandWordmark />

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center justify-center gap-5 xl:gap-7"
        >
          {MAIN_NAVIGATION.map(renderDesktopItem)}
        </nav>

        {/* Right: Primary Consultation CTA (Desktop) & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden lg:flex items-center">
            <PrimaryButton
              onClick={() => openConsultation('Residential Solar')}
              className="text-xs px-4 py-2 min-h-[38px]"
            >
              Get Free Consultation
            </PrimaryButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 dark:border-slate-700 text-[#164059] dark:text-[#F9FAFB] hover:bg-slate-50 dark:hover:bg-[#1F2937] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-xl">
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
            {MAIN_NAVIGATION.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isExpanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838]'
                          : 'text-[#164059] dark:text-[#F9FAFB] hover:bg-slate-50 dark:hover:bg-[#1F2937]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.to} className="rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 px-3 py-2.5 text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleToggleMobileExpand(item.label)}
                      aria-expanded={isExpanded}
                      aria-label={`Toggle ${item.label} submenu`}
                      className="p-2.5 text-[#64748B] dark:text-[#CBD5E1]"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {isExpanded ? (
                    <div className="pl-4 pb-2 space-y-1 border-l border-slate-200 dark:border-slate-700 ml-3">
                      {item.children?.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 rounded-md text-xs font-medium text-[#64748B] dark:text-[#CBD5E1] hover:text-[#217B3F] dark:hover:text-[#63A838]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}

            <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={getPhoneHref()}
                  onClick={() => trackConversionEvent('phone_click', { location: 'mobile_drawer' })}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#164059] dark:text-[#F9FAFB]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#217B3F] dark:text-[#FBD40B]" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
                <a
                  href={getWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('whatsapp_click', { location: 'mobile_drawer' })}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-full bg-[#217B3F] text-white text-xs font-bold"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <PrimaryButton
                onClick={() => {
                  setMobileOpen(false);
                  openConsultation('Residential Solar');
                }}
                className="w-full"
              >
                Get Free Consultation
              </PrimaryButton>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
    </>
  );
}
