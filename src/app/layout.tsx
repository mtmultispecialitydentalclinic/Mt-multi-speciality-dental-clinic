import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MT Multi Speciality Dental Clinic | Premium Implant & Dental Care",
    template: "%s | MT Multi Speciality Dental Clinic",
  },
  description:
    "From subtle enhancements to full reconstructions, we specialize in restoring healthy smiles with care that fits you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`} suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#f5f5f5] text-[#181C12] selection:bg-[#C7EF54] selection:text-[#181C12]"
      >
        {children}
      </body>
    </html>
  );
}
