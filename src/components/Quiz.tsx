"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { prefillContact } from "@/lib/prefill";
import { track } from "@/lib/analytics";

const GRADES = ["primary", "lower", "middle", "upper", "vocational"] as const;
const GOALS = ["grades", "exam", "gaps", "application"] as const;
const SUBJECTS = ["one", "two", "three"] as const;

type Answers = { grade?: string; goal?: string; subjects?: string };
type Result = "once" | "twice" | "thrice" | "coaching";

/** Empfehlung: Anzahl Fächer als Basis, große Lücken +1, Prüfung mindestens 2x */
function recommend(a: Answers): Result {
  if (a.goal === "application") return "coaching";
  let n = SUBJECTS.indexOf(a.subjects as (typeof SUBJECTS)[number]) + 1;
  if (a.goal === "gaps") n += 1;
  if (a.goal === "exam") n = Math.max(n, 2);
  return (["once", "twice", "thrice"] as const)[Math.min(n, 3) - 1];
}

export default function Quiz() {
  const t = useTranslations("quiz");
  const tp = useTranslations("pricing");
  const ts = useTranslations("services");
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);

  // Bei Bewerbung entfällt die Frage nach den Fächern
  const steps = [
    { key: "grade", options: GRADES },
    { key: "goal", options: GOALS },
    ...(answers.goal === "application" ? [] : [{ key: "subjects", options: SUBJECTS }]),
  ] as const;
  const done = step >= steps.length;
  const result = done ? recommend(answers) : null;

  function choose(key: string, value: string) {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    const total = next.goal === "application" ? 2 : 3;
    setStep(step + 1);
    if (step + 1 >= total) track("quiz_complete", { recommendation: recommend(next) });
  }

  function restart() {
    setAnswers({});
    setStep(0);
  }

  const planTitle = (r: Result) => (r === "coaching" ? ts("bewerbung.title") : tp(`plans.${r}.title`));

  function apply(r: Result) {
    const subject = [
      t(`grade.options.${answers.grade}`),
      t(`goal.options.${answers.goal}`),
      answers.subjects ? t(`subjects.options.${answers.subjects}`) : null,
    ]
      .filter(Boolean)
      .join(" · ");
    prefillContact({ subject, message: t("result.message", { plan: planTitle(r) }) });
  }

  const current = steps[step];

  return (
    <section id="quiz" className="py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-primary text-center mb-4">
          {t("sectionTitle")}
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-10">{t("subtitle")}</p>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-light p-6 sm:p-10 shadow-xl">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />

          {/* Fortschritt */}
          <div className="relative mb-8 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent-light to-amber-400"
                animate={{ width: `${(Math.min(step, steps.length) / steps.length) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            {!done && (
              <span className="text-xs font-semibold text-white/70 whitespace-nowrap">
                {t("step", { current: step + 1, total: steps.length })}
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!done && current ? (
              <motion.div
                key={current.key}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                  {t(`${current.key}.question`)}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {current.options.map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => choose(current.key, o)}
                      className="rounded-2xl bg-white/10 px-5 py-4 text-left font-semibold text-white ring-1 ring-white/20 transition hover:bg-white hover:text-primary hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      {t(`${current.key}.options.${o}`)}
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="mt-6 text-sm text-white/70 hover:text-white"
                  >
                    ← {t("back")}
                  </button>
                )}
              </motion.div>
            ) : result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="relative text-center"
              >
                <p className="text-sm font-bold uppercase tracking-wider text-amber-300">
                  {t("result.title")}
                </p>
                <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">{planTitle(result)}</p>
                {result !== "coaching" && (
                  <p className="mt-1 text-white/80">
                    {tp("from")} <span className="font-bold text-white">{tp(`plans.${result}.price`)} {tp("currency")}</span>{" "}
                    {tp("perMonth")}
                  </p>
                )}
                <p className="mx-auto mt-4 max-w-lg text-white/85">{t(`result.reasons.${result}`)}</p>
                <button
                  type="button"
                  data-cta={`quiz_${result}`}
                  onClick={() => apply(result)}
                  className="mt-8 inline-block rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-105"
                >
                  {t("result.cta")}
                </button>
                <p className="mt-3 text-xs text-white/60">{t("result.note")}</p>
                <button type="button" onClick={restart} className="mt-4 text-sm text-white/70 hover:text-white">
                  ↻ {t("restart")}
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
