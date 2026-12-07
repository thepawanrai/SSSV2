import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';
import { FOOTER_LINKS } from '../../config/navigation';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { trackConversionEvent } from '../../utils/analytics';
import { BrandWordmark } from './BrandWordmark';
import { SocialLinksRow } from '../ui/SocialLinksRow';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function Footer() {
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();
  const contactEmail = settings.contactEmail || BRAND_CONFIG.contact.email;

  const configuredSocials = [
    { label: 'Facebook', url: settings.socialLinks.facebook },
    { label: 'Instagram', url: settings.socialLinks.instagram },
    { label: 'YouTube', url: settings.socialLinks.youtube },
    { label: 'LinkedIn', url: settings.socialLinks.linkedin },
  ].filter((s) => Boolean(s.url && s.url.trim()));

  return (
    <footer className="bg-[#102F42] dark:bg-[#0B111C] text-slate-200 border-t border-[#164059]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.55fr_0.95fr_1fr_1.05fr_1.55fr] gap-8 xl:gap-10">
          {/* Left: Logo & Mini About */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <BrandWordmark variant="footer" />
            <div className="space-y-1.5 pt-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#FDE45C]">
                About {settings.brandName}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                {settings.footerDescription}
              </p>
            </div>
            <SocialLinksRow variant="footer" />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-300 hover:text-[#FDE45C] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solar Solutions */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">Solar Solutions</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.solutions.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-300 hover:text-[#FDE45C] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">Support & Legal</h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.companyAndSupport.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-300 hover:text-[#FDE45C] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact Details (Address, Call, WhatsApp) */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">Contact Details</h3>
            <div className="space-y-3.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FBD40B] shrink-0 mt-1" aria-hidden="true" />
                <address className="not-italic leading-relaxed">{settings.officeAddress}</address>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FBD40B] shrink-0" aria-hidden="true" />
                <a
                  href={getPhoneHref()}
                  onClick={() => trackConversionEvent('phone_click', { location: 'footer' })}
                  className="hover:text-[#FDE45C] transition-colors font-mono-tabular"
                >
                  {settings.contactPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FBD40B] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${contactEmail}`}
                  className="hover:text-[#FDE45C] transition-colors break-all"
                >
                  {contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-[#FBD40B] shrink-0" />
                <a
                  href={getWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversionEvent('whatsapp_click', { location: 'footer' })}
                  className="hover:text-[#FDE45C] transition-colors"
                >
                  WhatsApp: {settings.contactPhone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Social & Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-slate-400 text-center sm:text-left">
          <p className="w-full sm:w-auto text-center sm:text-left">
            © {BRAND_CONFIG.copyrightYear} {settings.brandName}. All rights reserved.
          </p>
          <div className="w-full sm:w-auto flex flex-wrap items-center justify-center sm:justify-end gap-4 text-center sm:text-right">
            {configuredSocials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-[#FDE45C] transition-colors"
              >
                {social.label}
              </a>
            ))}
            <p className="text-slate-300 text-center sm:text-right">
              Developed by{' '}
              <a
                href="https://www.pracharprasar.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FDE45C] hover:underline font-semibold"
              >
                Prachar Prasar
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
