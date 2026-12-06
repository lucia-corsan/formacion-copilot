import React from "react";

export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, "");

export const asset = (path: string) =>
  /^https?:\/\//i.test(path) ? path : BASE_PATH + path;

const mkDocIcon = (badge: string, bands: string[], letra: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
      `<defs><clipPath id="doc"><rect x="9" y="1" width="22" height="30" rx="2"/></clipPath></defs>` +
      `<g clip-path="url(#doc)">` +
      bands
        .map(
          (c, j) =>
            `<rect x="9" y="${1 + j * 7.5}" width="22" height="7.5" fill="${c}"/>`,
        )
        .join("") +
      `</g><rect x="1" y="8" width="16" height="16" rx="1.5" fill="${badge}"/>` +
      `<text x="9" y="20.6" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#fff">${letra}</text></svg>`,
  );

export const APP_ICONS: Record<string, string> = {
  word: mkDocIcon("#185ABD", ["#41A5EE", "#2B7CD3", "#185ABD", "#103F91"], "W"),
  excel: mkDocIcon(
    "#107C41",
    ["#33C481", "#21A366", "#107C41", "#185C37"],
    "X",
  ),
  outlook: mkDocIcon(
    "#0F6CBD",
    ["#50D9FF", "#28A8EA", "#0F6CBD", "#0A4A8C"],
    "O",
  ),
  powerpoint: mkDocIcon(
    "#C43E1C",
    ["#FF8F6B", "#ED6C47", "#C43E1C", "#911E0F"],
    "P",
  ),
  teams: mkDocIcon(
    "#464EB8",
    ["#7B83EB", "#6264A7", "#464EB8", "#33344A"],
    "T",
  ),
};

export const PILDORA_APP_ICON: Record<number, string> = {
  9: APP_ICONS.word,
  10: APP_ICONS.excel,
  11: APP_ICONS.outlook,
  12: APP_ICONS.powerpoint,
  13: APP_ICONS.teams,
};

const DEFS: Record<string, [string, string]> = {
  prompt: [
    "Prompt",
    " = indicación. Es el mensaje que escribes a Copilot pidiéndole algo. Cuanto más claro y concreto, mejor será la respuesta.",
  ],
  chat: [
    "Chat",
    " = conversación. La ventana donde escribes tus peticiones y Copilot te responde.",
  ],
  pages: [
    "Pages",
    " = páginas. Convierte una respuesta de Copilot en un documento editable para trabajarlo con tu equipo.",
  ],
  loop: [
    "Loop",
    ": aplicación de Microsoft 365 para colaborar en tiempo real sobre contenido compartido.",
  ],
  create: [
    "Create",
    " = crear. Modo de Copilot para generar imágenes e ilustraciones a partir de una descripción.",
  ],
  work: [
    "Work",
    " = trabajo. Modo en el que Copilot usa los datos de tu organización: correos, archivos y reuniones.",
  ],
  web: [
    "Web",
    " = web. Modo en el que Copilot responde con información pública de internet.",
  ],
};

export function glosificar(
  texto: string,
  glosAbierto: string | null | undefined,
  onToggle: (id: string) => void,
) {
  const partes = String(texto).split(
    /(\bprompts?\b|\bChat\b|\bPages\b|\bLoop\b|\bCreate\b|\bWork\b|\bWeb\b)/,
  );
  return partes.map((p, i) => {
    let clave = p.toLowerCase();
    if (clave === "prompts") clave = "prompt";
    const def = DEFS[clave];
    if (!def || i % 2 === 0) return p;
    const id = clave + "-" + i;
    return React.createElement(
      "span",
      {
        className: "glos" + (glosAbierto === id ? " glos-abierto" : ""),
        key: i,
        tabIndex: 0,
        onClick: (e: React.MouseEvent) => {
          e.stopPropagation();
          onToggle(id);
        },
      },
      p,
      React.createElement("i", { className: "glos-i" }, "i"),
      React.createElement(
        "span",
        { className: "glos-tip" },
        React.createElement("strong", null, def[0]),
        def[1],
      ),
    );
  });
}
