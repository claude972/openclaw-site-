"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

const PROJECT_TYPES = [
  "Rénovation complète",
  "Agencement sur-mesure",
  "Cuisine & salle de bain",
  "Électricité & domotique",
  "Autre",
];

const BUDGETS = [
  "< 10 000 €",
  "10 000 – 30 000 €",
  "30 000 – 80 000 €",
  "80 000 € +",
  "Non défini",
];

type Errors = Partial<Record<"name" | "phone" | "email" | "city" | "consent", string>>;

/**
 * Formulaire optimisé conversion : téléphone obligatoire, email optionnel.
 * En Martinique, 90% des leads qualifiés passent par téléphone/WhatsApp.
 */

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    type: PROJECT_TYPES[0],
    budget: BUDGETS[4],
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key as keyof Errors])
      setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Indiquez votre nom.";
    if (!/^[\d\s+().-]{8,}$/.test(form.phone))
      e.phone = "Numéro de téléphone invalide.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Adresse e-mail invalide.";
    if (form.city.trim().length < 2) e.city = "Indiquez votre commune.";
    if (!form.consent)
      e.consent = "Vous devez accepter pour que l'on vous recontacte.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    const body = [
      `Nom : ${form.name}`,
      `Téléphone : ${form.phone}`,
      `E-mail : ${form.email}`,
      `Commune : ${form.city}`,
      `Type de projet : ${form.type}`,
      `Budget estimé : ${form.budget}`,
      "",
      form.message || "(pas de message)",
    ].join("\n");
    const href = `mailto:${SITE.contact.email}?subject=${encodeURIComponent(
      `Demande de devis — ${form.name}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-lg border border-ligne bg-anthracite p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rouge/15 text-rouge">
          ✓
        </div>
        <h3 className="font-display text-2xl font-semibold text-craie">
          Merci, {form.name.split(" ")[0]} !
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm text-beton">
          Votre demande a été préparée dans votre messagerie. Si rien ne
          s'est ouvert, écrivez-nous directement à{" "}
          <a
            href={`mailto:${SITE.contact.email}`}
            className="text-craie link-underline"
          >
            {SITE.contact.email}
          </a>
          . Nous vous répondons sous 48&nbsp;h ouvrées.
        </p>
      </div>
    );
  }

  const fieldCls =
    "w-full rounded-sm border border-ligne bg-noir px-4 py-3 text-craie placeholder:text-beton-2 transition-colors focus:border-rouge focus:outline-none";
  const labelCls = "mb-2 block text-sm font-medium text-craie";
  const errCls = "mt-1.5 text-xs text-rouge-vif";

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>
            Nom complet <span className="text-rouge">*</span>
          </label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "cf-name-err" : undefined}
            className={fieldCls}
            placeholder="Jean Dupont"
          />
          {errors.name && (
            <p id="cf-name-err" className={errCls}>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-phone" className={labelCls}>
            Téléphone <span className="text-rouge">*</span>
          </label>
          <input
            id="cf-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "cf-phone-err" : undefined}
            className={fieldCls}
            placeholder="0696 00 00 00"
          />
          {errors.phone && (
            <p id="cf-phone-err" className={errCls}>
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className={labelCls}>
            E-mail <span className="text-rouge">*</span>
          </label>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "cf-email-err" : undefined}
            className={fieldCls}
            placeholder="jean@exemple.com"
          />
          {errors.email && (
            <p id="cf-email-err" className={errCls}>
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-city" className={labelCls}>
            Commune <span className="text-rouge">*</span>
          </label>
          <input
            id="cf-city"
            type="text"
            value={form.city}
            onChange={(e) => set("city", e.target.value)}
            aria-invalid={!!errors.city}
            aria-describedby={errors.city ? "cf-city-err" : undefined}
            className={fieldCls}
            placeholder="Le Vauclin"
          />
          {errors.city && (
            <p id="cf-city-err" className={errCls}>
              {errors.city}
            </p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className={labelCls}>Type de projet</legend>
        <div className="flex flex-wrap gap-2">
          {PROJECT_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set("type", t)}
              aria-pressed={form.type === t}
              className={`rounded-sm border px-4 py-2 text-sm transition-colors ${
                form.type === t
                  ? "border-rouge bg-rouge/10 text-craie"
                  : "border-ligne text-beton hover:border-beton-2 hover:text-craie"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelCls}>Budget estimé (optionnel)</legend>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => set("budget", b)}
              aria-pressed={form.budget === b}
              className={`rounded-sm border px-4 py-2 text-sm transition-colors ${
                form.budget === b
                  ? "border-rouge bg-rouge/10 text-craie"
                  : "border-ligne text-beton hover:border-beton-2 hover:text-craie"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="cf-msg" className={labelCls}>
          Votre projet (optionnel)
        </label>
        <textarea
          id="cf-msg"
          rows={4}
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          className={`${fieldCls} resize-y`}
          placeholder="Décrivez votre projet, surface, délais souhaités…"
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-beton">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={!!errors.consent}
            className="mt-1 h-4 w-4 accent-rouge"
          />
          <span>
            J'accepte que mes informations soient utilisées pour être
            recontacté(e) au sujet de ma demande.{" "}
            <span className="text-rouge">*</span>
          </span>
        </label>
        {errors.consent && <p className={errCls}>{errors.consent}</p>}
      </div>

      <button
        type="submit"
        className="inline-flex w-fit items-center gap-2 rounded-sm bg-rouge px-8 py-4 text-sm font-medium text-blanc transition-colors hover:bg-rouge-vif"
      >
        Envoyer ma demande <span aria-hidden>→</span>
      </button>
      <p className="mono text-xs text-beton-2">
        * Champs obligatoires. Réponse sous 48&nbsp;h ouvrées.
      </p>
    </form>
  );
}
