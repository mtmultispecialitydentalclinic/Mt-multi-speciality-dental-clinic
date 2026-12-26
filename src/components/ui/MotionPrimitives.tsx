"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-url";
import type { Doctor, Testimonial } from "@/types/database";

export const DENTIX_EASE = [0.22, 1, 0.36, 1] as const;

interface DentixButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "olive" | "white" | "outline" | "cyan";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
  icon?: React.ReactNode;
}

export function DentixButton({
  href,
  onClick,
  children,
  variant = "olive",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  external = false,
  icon,
}: DentixButtonProps) {
  const prefersReduced = useReducedMotion();

  const variantClasses: Record<NonNullable<DentixButtonProps["variant"]>, string> = {
    olive:
      "bg-[#C7EF54] text-[#181C12] border border-[#B3DC3E] hover:text-[#181C12] hover:border-[#e5e7eb] shadow-[0_2px_10px_rgba(199,239,84,0.35),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:shadow-[0_4px_14px_rgba(0,0,0,0.08)]",
    white:
      "bg-white text-[#181C12] border border-[#e5e7eb] hover:text-[#181C12] hover:border-[#B3DC3E] shadow-sm",
    outline:
      "bg-white text-[#181C12] border border-[#e5e7eb] hover:text-[#181C12] hover:border-[#B3DC3E]",
    cyan: "bg-[#29B6D8] text-white border border-[#29B6D8] hover:text-[#181C12]",
  };

  const hoverFillClasses: Record<NonNullable<DentixButtonProps["variant"]>, string> = {
    olive: "bg-white",
    white: "bg-[#C7EF54]",
    outline: "bg-[#C7EF54]",
    cyan: "bg-white",
  };

  const sizeClasses: Record<NonNullable<DentixButtonProps["size"]>, string> = {
    sm: "h-[42px] px-4 text-[14px] gap-2.5",
    md: "h-[48px] px-5 text-[14px] gap-2.5",
    lg: "h-[56px] px-6 text-[15px] gap-3",
  };

  const innerContent = (
    <motion.span
      whileHover={prefersReduced || disabled ? undefined : { y: -1 }}
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.22, ease: DENTIX_EASE }}
      className={`group relative overflow-hidden inline-flex items-center justify-between rounded-full font-medium tracking-tight transition-all duration-300 select-none touch-manipulation ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"} ${className}`}
    >
      {/* Dentix Round/Circular Expanding Hover / Mobile Tap Fill */}
      <span
        aria-hidden="true"
        className={`absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-[140%] aspect-square rounded-full scale-0 group-hover:scale-125 group-active:scale-125 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${hoverFillClasses[variant]}`}
      />

      {/* Button Label */}
      <span className="relative z-10">{children}</span>

      {/* Animated Arrow / Custom Icon */}
      <span className="relative z-10 flex items-center justify-center w-5 h-5 overflow-hidden shrink-0">
        {icon ? (
          <span className="transition-transform duration-300 group-hover:scale-110 group-active:scale-110">{icon}</span>
        ) : (
          <>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5 group-active:translate-x-5 group-active:-translate-y-5" />
            <ArrowUpRight
              aria-hidden="true"
              className="w-4 h-4 absolute -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-active:translate-x-0 group-active:translate-y-0"
            />
          </>
        )}
      </span>
    </motion.span>
  );

  const wrapperClass = className.includes("w-full")
    ? className.includes("sm:w-auto")
      ? "block w-full sm:inline-block sm:w-auto"
      : "block w-full"
    : "inline-block";

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={wrapperClass}>
          {innerContent}
        </a>
      );
    }
    return (
      <Link href={href} className={wrapperClass}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={wrapperClass}>
      {innerContent}
    </button>
  );
}

export function ScrollRevealStatement({
  highlightPrefix,
  restText,
  className = "",
  highlightColor = "#4A5E00",
}: {
  highlightPrefix: string;
  restText: string;
  className?: string;
  highlightColor?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.65"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.75, 1]);

  if (prefersReduced) {
    return (
      <p ref={ref} className={className}>
        <span style={{ color: highlightColor }}>{highlightPrefix}</span> {restText}
      </p>
    );
  }

  return (
    <motion.p ref={ref} style={{ opacity }} className={className}>
      <span style={{ color: highlightColor }}>{highlightPrefix}</span> {restText}
    </motion.p>
  );
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: DENTIX_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: DENTIX_EASE },
        },
      }}
      whileHover={prefersReduced ? undefined : { y: -3 }}
      transition={{ duration: 0.25, ease: DENTIX_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const numericTarget = parseInt(value.replace(/[^\d]/g, ""), 10);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView || Number.isNaN(numericTarget)) return;
    let frame = 0;
    const totalFrames = 32;
    const timer = setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setDisplay(Math.round(numericTarget * progress));
      if (frame >= totalFrames) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, [isInView, numericTarget]);

  if (Number.isNaN(numericTarget)) {
    return (
      <span ref={ref}>
        {value}
        {suffix}
      </span>
    );
  }

  return (
    <span ref={ref}>
      {isInView ? display : 0}
      {suffix}
    </span>
  );
}

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  title,
}: {
  beforeUrl: string;
  afterUrl: string;
  title: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden select-none bg-[#f5f5f5] border border-[#e5e7eb] group">
      <img
        src={afterUrl}
        alt={`${title} - After`}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeUrl}
          alt={`${title} - Before`}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-medium bg-black/45 text-white backdrop-blur-md">
        Before
      </span>
      <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-xs font-medium bg-[#C7EF54] text-[#181C12]">
        After
      </span>

      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.25)] pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-[#181C12] shadow-lg flex items-center justify-center font-bold text-xs border-2 border-[#C7EF54]">
          &lt;&gt;
        </div>
      </div>

      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Compare before and after for ${title}`}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
      />
    </div>
  );
}

export function GoogleReviewBadge({
  testimonials = [],
  rating = "5.0",
  reviewCount = "Reviews on Google",
  showStars = true,
  variant = "dark",
}: {
  doctors?: Doctor[];
  testimonials?: Testimonial[];
  rating?: string;
  reviewCount?: string;
  showStars?: boolean;
  variant?: "dark" | "light";
}) {
  const isDark = variant === "dark";
  const numericRating = Math.max(0, Math.min(5, Number.parseFloat(rating) || 5.0));
  const badgeAvatars = testimonials.slice(0, 4);

  return (
    <div
      className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-full ${
        isDark
          ? "bg-black/45 backdrop-blur-md border border-white/15 text-white"
          : "bg-white/75 border border-[#B3DC3E] text-[#181C12]"
      }`}
    >
      <div className="flex -space-x-2 shrink-0">
        {badgeAvatars.length > 0 ? (
          badgeAvatars.map((t) =>
            t.patient_photo_url ? (
              <img
                key={t.id}
                src={getOptimizedCloudinaryUrl(t.patient_photo_url, { width: 120 })}
                alt={t.patient_name}
                className={`w-7 h-7 rounded-full object-cover object-top ring-1 ${
                  isDark ? "ring-white" : "ring-[#C7EF54]"
                }`}
              />
            ) : (
              <div
                key={t.id}
                title={t.patient_name}
                className={`w-7 h-7 rounded-full bg-[#C7EF54] text-[#181C12] font-bold text-[11px] flex items-center justify-center ring-1 ${
                  isDark ? "ring-white" : "ring-[#4A5E00]/30"
                }`}
              >
                {t.patient_name.charAt(0).toUpperCase()}
              </div>
            )
          )
        ) : (
          <div
            className={`w-7 h-7 rounded-full bg-white flex items-center justify-center ring-1 ${
              isDark ? "ring-white" : "ring-[#B3DC3E]"
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
          </div>
        )}
      </div>
      <div className="flex flex-col leading-tight">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold">{rating}</span>
          {showStars && (
            <div className="flex items-center gap-0.5" aria-label={`${numericRating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => {
                const filled = i < Math.round(numericRating);
                return (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 shrink-0 ${
                      filled
                        ? isDark
                          ? "fill-white text-white"
                          : "fill-[#181C12] text-[#181C12]"
                        : isDark
                        ? "text-white/35"
                        : "text-[#181C12]/25"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
        <span className={`text-xs mt-0.5 ${isDark ? "text-white/85" : "text-[#181C12]/80"}`}>
          {reviewCount}
        </span>
      </div>
    </div>
  );
}
