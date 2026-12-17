/** Event, mit dem Quiz und Preisrechner das Kontaktformular vorausfüllen */
export const PREFILL_EVENT = "bfm:prefill";

export type Prefill = { subject?: string; message?: string };

export function prefillContact(p: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: p }));
  document.getElementById("schnuppertag")?.scrollIntoView({ behavior: "smooth", block: "center" });
}
