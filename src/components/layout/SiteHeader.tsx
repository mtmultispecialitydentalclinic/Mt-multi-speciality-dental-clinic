"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, CalendarPlus, Plus } from "lucide-react";
import { DentixButton, DENTIX_EASE } from "@/components/ui/MotionPrimitives";
import type { NavigationItem, WebsiteSettings, WhatsAppSettings } from "@/types/database";

interface SiteHeaderProps {
  settings: WebsiteSettings;
  navigation: NavigationItem[];
  whatsapp: WhatsAppSettings;
}

export function SiteHeader({ settings, navigation }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (mobileOpen) {
      setHidden(false);
      return;
    }
    if (latest > previous && latest > 90) {
      setHidden(true);
    } else if (latest < previous) {
      setHidden(false);
    }
  });

  useEffect(() => {
    setMobileOpen(false);
    setHidden(false);
  }, [pathname]);

  const regularLinks = navigation.filter((n) => n.is_visible && !n.is_cta);
  const ctaLink = navigation.find((n) => n.is_visible && n.is_cta);

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-115%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.32, ease: DENTIX_EASE }}
      className="fixed top-0 left-0 right-0 z-50 w-full px-2 pt-2"
    >
      <div
        className={`mx-auto w-full rounded-[20px] overflow-hidden transition-colors duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.08)] ${
          mobileOpen ? "bg-[#C7EF54] text-[#181C12]" : "bg-white text-[#181C12]"
        }`}
      >
        <div className="h-[72px] pl-5 pr-5 flex items-center justify-between gap-4 ">
          {/* Left: MT Dental Clinic Logo + Brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative w-11 h-11 p-1 rounded-xl bg-[#0e3e0e] border border-[#d1d5db] shrink-0 transition-transform duration-300 group-hover:scale-105">
              <img
                src={settings.logo_url || "/images/mt-logo.png"}
                alt={settings.clinic_name}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-bold text-[15px] sm:text-[17px] tracking-tight text-[#181C12]">
              {settings.clinic_name}
            </span>
          </Link>

          {/* Desktop Right: Nav Links with Dentix Underline Hover + #C7EF54 Book Online Pill */}
          <div className="hidden lg:flex items-center gap-7">
            <nav className="flex items-center gap-6">
              {regularLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`group relative py-2 text-[14px] font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[#4A5E00] font-semibold"
                        : "text-[#181C12] hover:text-[#4A5E00]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0.5 h-[2px] rounded-full bg-[#4A5E00] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <DentixButton
              href={ctaLink?.href || "/book"}
              variant="olive"
              size="sm"
              icon={<CalendarPlus className="w-4 h-4" />}
            >
              {ctaLink?.label || "Book Online"}
            </DentixButton>
          </div>

          {/* Mobile Animated 2-Line (= -> ×) Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center text-[#181C12]"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
              transition={{ duration: 0.25, ease: DENTIX_EASE }}
              className="absolute w-5 h-[2px] rounded-full bg-current"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
              transition={{ duration: 0.25, ease: DENTIX_EASE }}
              className="absolute w-5 h-[2px] rounded-full bg-current"
            />
          </button>
        </div>

        {/* Dentix Mobile Full-Bleed Edge-to-Edge Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: DENTIX_EASE }}
              className="lg:hidden overflow-hidden border-t border-[#181C12]/10"
            >
              <Link
                href={ctaLink?.href || "/book"}
                className="flex items-center justify-between px-6 py-5 bg-white text-[#181C12] font-medium text-[22px] leading-tight active:bg-[#f5f5f5] transition-colors"
              >
                <span>{ctaLink?.label || "Book Online"}</span>
                <Plus className="w-6 h-6 text-[#4A5E00]" />
              </Link>

              <nav className="flex flex-col divide-y divide-[#181C12]/10">
                {regularLinks.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25, ease: DENTIX_EASE }}
                  >
                    <Link
                      href={item.href}
                      className="flex items-center justify-between px-6 py-5 bg-[#C7EF54] text-[#181C12] font-medium text-[22px] leading-tight active:bg-[#BBE346] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-6 h-6 text-[#181C12]" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
