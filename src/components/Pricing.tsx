"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { prefillContact } from "@/lib/prefill";

const planKeys = ["once", "twice", "thrice"] as const;
const PER_WEEK = { once: 1, twice: 2, thrice: 3 } as const;
const WEEKS_PER_MONTH = 52 / 12;

export default function Pricing() {
  const t = useTranslations("pricing");
  const [but, setBut] = useState<boolean | null>(null);

  function request(key: (typeof planKeys)[number]) {
    const message =
      t("calc.message", { plan: t(`plans.${key}.title`), price: t(`plans.${key}.price`) }) +
      (but ? " " + t("calc.messageBut") : "");
    prefillContact({ message });
  }

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-primary text-center mb-4">
          {t("sectionTitle")}
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16">
          {t("subtitle")}
        </p>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {planKeys.map((key) => {
            const isPopular = key === "twice";
            const features = t.raw(`plans.${key}.features`) as string[];

            return (
              <div
                key={key}
                className={`relative rounded-2xl p-8 transition-all ${
                  isPopular
                    ? "border-2 border-accent scale-105 shadow-xl bg-white"
                    : "border border-gray-200 shadow-md bg-white"
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold text-white">
                    {t("popular")}
                  </div>
                )}

                <h3 className="text-xl font-bold text-primary mb-2">
                  {t(`plans.${key}.title`)}
                </h3>

                <div className="mb-6">
                  <span className="text-sm text-gray-500">{t("from")} </span>
                  <span className="text-4xl font-extrabold text-primary">
                    {t(`plans.${key}.price`)}&nbsp;{t("currency")}
                  </span>
                  <span className="text-sm text-gray-500">
                    {" "}{t("perMonth")}
                  </span>
                  <p className="mt-1 text-sm font-medium text-accent-dark">
                    {t("calc.perSession", {
                      price: Math.round(Number(t(`plans.${key}.price`)) / (PER_WEEK[key] * WEEKS_PER_MONTH)),
                    })}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg
                        className="w-5 h-5 text-accent flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  data-cta={`pricing_${key}`}
                  onClick={(e) => {
                    e.preventDefault();
                    request(key);
                  }}
                  className={`block w-full text-center rounded-full py-3 font-semibold transition-colors ${
                    isPopular
                      ? "bg-accent text-white hover:bg-accent-dark"
                      : "bg-primary/10 text-primary hover:bg-primary hover:text-white"
                  }`}
                >
                  {t("cta")}
                </a>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-gray-400">{t("calc.perSessionNote")}</p>

        {/* Bildung und Teilhabe */}
        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">{t("calc.butBadge")}</p>
              <p className="mt-1 font-semibold text-primary">{t("calc.butQuestion")}</p>
            </div>
            <div className="flex shrink-0 gap-2" role="radiogroup" aria-label={t("calc.butQuestion")}>
              {([true, false] as const).map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  role="radio"
                  aria-checked={but === v}
                  onClick={() => setBut(v)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    but === v
                      ? "bg-emerald-600 text-white shadow"
                      : "bg-white text-gray-700 ring-1 ring-gray-200 hover:ring-emerald-400"
                  }`}
                >
                  {v ? t("calc.yes") : t("calc.no")}
                </button>
              ))}
            </div>
          </div>
          <AnimatePresence initial={false}>
            {but !== null && (
              <motion.div
                key={String(but)}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <p className="pt-4 text-sm text-gray-700">{but ? t("calc.butYes") : t("calc.butNo")}</p>
                {but && (
                  <button
                    type="button"
                    data-cta="pricing_but"
                    onClick={() => prefillContact({ message: t("calc.messageBut") })}
                    className="mt-4 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                  >
                    {t("calc.butCta")}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
