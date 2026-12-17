import Link from "next/link";
import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppClickToChatUrl } from "@/lib/whatsapp";
import type {
  Doctor,
  NavigationItem,
  Treatment,
  WebsiteSettings,
  WhatsAppSettings,
} from "@/types/database";

interface SiteFooterProps {
  settings: WebsiteSettings;
  navigation: NavigationItem[];
  treatments: Treatment[];
  doctors: Doctor[];
  whatsapp: WhatsAppSettings;
}

export function SiteFooter({
  settings,
  navigation,
  treatments,
  whatsapp,
}: SiteFooterProps) {
  const waPhone = whatsapp.whatsapp_number || settings.whatsapp_number;
  const waUrl =
    whatsapp.is_enabled && waPhone
      ? buildWhatsAppClickToChatUrl(
          waPhone,
          `Hello ${settings.clinic_name}, I would like to book an appointment.`
        )
      : null;

  const navLinks = navigation.filter((n) => n.is_visible && !n.is_cta);
  const socialEntries = Object.entries(settings.social_links || {}).filter(
    ([, val]) => Boolean(val)
  );

  return (
    <footer className="px-3 pb-4 pt-3 bg-[#f5f5f5]">
      <div className="bg-white rounded-[24px] p-8 sm:p-12 lg:p-14 border border-[#e5e7eb]/70">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {/* Column 1: Logo & Circular Social Buttons (Full-width centered on mobile, left-aligned on desktop) */}
          <div className="col-span-2 lg:col-span-1 space-y-5 flex flex-col items-center text-center lg:items-start lg:text-left">
            <Link href="/" className="inline-flex flex-col lg:flex-row items-center gap-3">
              <div className="w-16 h-16 lg:w-12 lg:h-12 p-1.5 lg:p-1 rounded-2xl lg:rounded-xl overflow-hidden bg-[#0e3e0e] border border-[#d1d5db] shrink-0">
                <img
                  src={settings.logo_url || "/images/mt-logo.png"}
                  alt={settings.clinic_name}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-bold text-xl lg:text-lg text-[#181C12]">
                {settings.clinic_name}
              </span>
            </Link>

            {settings.footer_description && (
              <p className="text-sm text-[#52525b] leading-relaxed hidden lg:block">
                {settings.footer_description}
              </p>
            )}

            {socialEntries.length > 0 && (
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                {socialEntries.map(([platform, url]) => {
                  const key = platform.toLowerCase();
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={platform}
                      className="w-11 h-11 rounded-full bg-white border border-[#e5e7eb] hover:bg-[#C7EF54] hover:border-[#B3DC3E] text-[#4A5E00] flex items-center justify-center transition-colors"
                    >
                      {key === "instagram" ? (
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                      ) : key === "facebook" ? (
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                      ) : key === "linkedin" ? (
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect width="4" height="12" x="2" y="9" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                      ) : (
                        <Globe className="w-4 h-4" />
                      )}
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Column 2: SERVICES (Left half on mobile) */}
          <div className="col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#52525b] mb-4">
              SERVICES
            </h3>
            <ul className="space-y-2.5 text-sm text-[#111111]">
              {treatments.slice(0, 6).map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/services/${t.slug}`}
                    className="hover:text-[#4A5E00] transition-colors"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
              {treatments.length === 0 && (
                <li className="text-[#52525b] text-xs">
                  Add treatments in Admin → Treatments.
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: QUICK LINKS (Right half on mobile) */}
          <div className="col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#52525b] mb-4">
              QUICK LINKS
            </h3>
            <ul className="space-y-2.5 text-sm text-[#111111]">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="hover:text-[#5b7a12] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="hover:text-[#5b7a12] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-[#5b7a12] transition-colors">
                  Book Online
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: CONTACT INFO (Full-width below Services & Quick Links on mobile) */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#52525b] mb-4">
              CONTACT INFO
            </h3>
            <ul className="space-y-3 text-sm text-[#111111]">
              {settings.email && (
                <li className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#eef4e2] text-[#5b7a12] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <a href={`mailto:${settings.email}`} className="hover:text-[#5b7a12] truncate">
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.primary_phone && (
                <li className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#eef4e2] text-[#5b7a12] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <a href={`tel:${settings.primary_phone}`} className="hover:text-[#5b7a12]">
                    {settings.primary_phone}
                  </a>
                </li>
              )}
              {waUrl && (
                <li className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#eef4e2] text-[#5b7a12] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#5b7a12]"
                  >
                    WhatsApp: {waPhone}
                  </a>
                </li>
              )}
              {settings.address && (
                <li className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#eef4e2] text-[#5b7a12] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span>{settings.address}</span>
                </li>
              )}
              {settings.opening_hours && (
                <li className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#eef4e2] text-[#5b7a12] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <span>{settings.opening_hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar on #f5f5f5 */}
      <div className="px-4 pt-5 pb-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#52525b]">
        <p>{settings.copyright_text || `© ${new Date().getFullYear()} ${settings.clinic_name}. All rights reserved.`}</p>
        <Link href="/admin/login" className="hover:text-[#5b7a12] transition-colors">
          Clinic Admin
        </Link>
      </div>
    </footer>
  );
}
