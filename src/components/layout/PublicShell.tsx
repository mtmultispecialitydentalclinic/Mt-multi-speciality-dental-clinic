import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { buildWhatsAppClickToChatUrl } from "@/lib/whatsapp";
import type {
  Doctor,
  NavigationItem,
  Treatment,
  WebsiteSettings,
  WhatsAppSettings,
} from "@/types/database";

interface PublicShellProps {
  settings: WebsiteSettings;
  navigation: NavigationItem[];
  treatments: Treatment[];
  doctors: Doctor[];
  whatsapp: WhatsAppSettings;
  hideFloatingWhatsAppOnMobile?: boolean;
  children: React.ReactNode;
}

export function PublicShell({
  settings,
  navigation,
  treatments,
  doctors,
  whatsapp,
  hideFloatingWhatsAppOnMobile = false,
  children,
}: PublicShellProps) {
  const waPhone = whatsapp.whatsapp_number || settings.whatsapp_number || settings.primary_phone;
  const waUrl =
    whatsapp.is_enabled !== false && waPhone
      ? buildWhatsAppClickToChatUrl(
          waPhone,
          `Hello ${settings.clinic_name}, I would like to book an appointment.`
        )
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f5] text-[#181C12] pt-[78px] overflow-x-clip">
      <SiteHeader settings={settings} navigation={navigation} whatsapp={whatsapp} />
      <main className="flex-1">{children}</main>
      <SiteFooter
        settings={settings}
        navigation={navigation}
        treatments={treatments}
        doctors={doctors}
        whatsapp={whatsapp}
      />

      {waUrl && (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white ${
            hideFloatingWhatsAppOnMobile ? "hidden sm:flex" : "flex"
          } items-center justify-center shadow-[0_10px_28px_rgba(37,211,102,0.38)] hover:scale-105 active:scale-95 transition-all duration-200`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-7 h-7"
            aria-hidden="true"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.313-4.984-4.359-5.141-4.563-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1s.516.234.594.359c.078.125.078.734-.172 1.438z" />
          </svg>
        </a>
      )}
    </div>
  );
}
