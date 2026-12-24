import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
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
  children: React.ReactNode;
}

export function PublicShell({
  settings,
  navigation,
  treatments,
  doctors,
  whatsapp,
  children,
}: PublicShellProps) {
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
    </div>
  );
}
