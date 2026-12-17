"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import AnimatedCounter from "@/components/AnimatedCounter";
import { REVIEW_AVERAGE, REVIEW_COUNT } from "@/lib/reviews";

export default function Hero() {
  const t = useTranslations("hero");
  const tr = useTranslations("reviews");
  const stats = [
    { target: 70, suffix: "+", label: t("stats.students") },
    { target: 5, suffix: "+", label: t("stats.years") },
    { target: 100, suffix: "%", label: t("stats.satisfaction") },
  ];

  return (
    <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-primary via-primary-light to-accent overflow-hidden">
      {/* Team photo — absolute, full height of section, right half */}
      <div className="hidden lg:block absolute inset-0">
        <div className="absolute right-0 top-0 bottom-0 w-[55%]">
          <Image
            src="/images/team.jpg"
            alt="Mehmet und Ali — BFM Gründer"
            fill
            className="object-cover object-top grayscale opacity-50"
            priority
          />
        </div>
        {/* Smooth fade from left — wide gradient covering the seam */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary from-35% via-primary/95 via-45% to-transparent to-75%" />
        {/* Fade bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
        {/* Fade top */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-transparent to-transparent" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-light/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 w-full">
        <div className="lg:max-w-xl text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            {t("title")}
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-xl mx-auto lg:mx-0 mb-10">
            {t("subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row items-center lg:items-center justify-center lg:justify-start gap-5">
            <a
              href="#contact"
              data-cta="hero"
              className="inline-block rounded-full bg-white px-8 py-4 text-lg font-bold text-primary shadow-lg hover:scale-105 transition-transform"
            >
              {t("cta")}
            </a>
            {/* Google-Bewertung — stärkstes Argument direkt sichtbar */}
            <a
              href="#reviews"
              data-cta="hero_reviews"
              className="group flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-2.5 ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-white/20"
            >
              <span className="text-2xl font-extrabold text-white">
                {REVIEW_AVERAGE.toLocaleString("de-DE", { minimumFractionDigits: 1 })}
              </span>
              <span className="text-left leading-tight">
                <span className="block text-amber-400 tracking-wider" aria-hidden="true">★★★★★</span>
                <span className="block text-xs text-white/85 group-hover:text-white">
                  {tr("summary", { count: REVIEW_COUNT })}
                </span>
              </span>
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-8 sm:gap-12">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-extrabold text-white"><AnimatedCounter target={s.target} suffix={s.suffix} /></div>
                <div className="text-sm text-white/80 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
