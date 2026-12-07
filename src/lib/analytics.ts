import posthog from "posthog-js";

const KEY =
  import.meta.env.PUBLIC_POSTHOG_KEY ||
  "phc_o4z2TXdkDwRtP7FX2wdhWFnDsEFe3V2UNaXdq5q6GSWp";
const HOST = import.meta.env.PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

let ready = false;

export function initAnalytics() {
  if (ready || typeof window === "undefined" || !KEY) return;
  posthog.init(KEY, {
    api_host: HOST,
    defaults: "2025-05-24",
    person_profiles: "identified_only",
    capture_pageview: true,
    capture_pageleave: true,
  });
  ready = true;
}

export function track(event: string, props?: Record<string, unknown>) {
  if (!ready) return;
  posthog.capture(event, props);
}

export function identifyFeedbackAuthor(nombre?: string, contacto?: string) {
  if (!ready) return;
  const cleanName = nombre?.trim() || "";
  const cleanContact = contacto?.trim() || "";
  if (!cleanName && !cleanContact) return;

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
  const isUniqueContact = isEmail || /linkedin\.com/i.test(cleanContact);
  const distinctId = isUniqueContact
    ? cleanContact.toLowerCase()
    : posthog.get_distinct_id();

  const personProps: Record<string, string> = {};
  if (cleanName) personProps.name = cleanName;
  if (cleanContact) personProps.contacto = cleanContact;
  if (isEmail) personProps.email = cleanContact.toLowerCase();

  posthog.identify(distinctId, personProps);
}

// Envío fiable al cerrar o ocultar la pestaña
export function trackBeacon(event: string, props?: Record<string, unknown>) {
  if (!ready) return;
  posthog.capture(event, props, { transport: "sendBeacon" });
}

export function trackPageview(url?: string) {
  if (!ready) return;
  posthog.capture("$pageview", url ? { $current_url: url } : undefined);
}
