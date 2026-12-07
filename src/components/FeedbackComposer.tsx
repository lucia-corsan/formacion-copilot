import React, { useEffect, useState } from "react";

export interface FeedbackSubmission {
  texto: string;
  nombre?: string;
  contacto?: string;
}

const IDENTITY_STORAGE_KEY = "m365plan-identidad";

function readStoredIdentity(): { nombre: string; contacto: string } {
  if (typeof window === "undefined") return { nombre: "", contacto: "" };
  try {
    const raw = localStorage.getItem(IDENTITY_STORAGE_KEY);
    if (!raw) return { nombre: "", contacto: "" };
    const parsed = JSON.parse(raw);
    return {
      nombre: typeof parsed?.nombre === "string" ? parsed.nombre : "",
      contacto: typeof parsed?.contacto === "string" ? parsed.contacto : "",
    };
  } catch {
    return { nombre: "", contacto: "" };
  }
}

interface FeedbackComposerProps {
  id: string;
  label: string;
  hideLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
  onSubmit: (submission: FeedbackSubmission) => void;
  placeholder: string;
  submitLabel: string;
  statusMessage?: string;
  rows?: number;
  compact?: boolean;
  defaultIdentityOpen?: boolean;
}

export function FeedbackComposer({
  id,
  label,
  hideLabel = false,
  value,
  onChange,
  onSubmit,
  placeholder,
  submitLabel,
  statusMessage,
  rows = 2,
  compact = false,
  defaultIdentityOpen = false,
}: FeedbackComposerProps) {
  const [nombre, setNombre] = useState("");
  const [contacto, setContacto] = useState("");
  const [showIdentity, setShowIdentity] = useState(defaultIdentityOpen);

  useEffect(() => {
    const stored = readStoredIdentity();
    if (stored.nombre || stored.contacto) {
      setNombre(stored.nombre);
      setContacto(stored.contacto);
      setShowIdentity(true);
    }
  }, []);

  const persistIdentity = (nextNombre: string, nextContacto: string) => {
    try {
      const n = nextNombre.trim();
      const c = nextContacto.trim();
      if (!n && !c) {
        localStorage.removeItem(IDENTITY_STORAGE_KEY);
      } else {
        localStorage.setItem(
          IDENTITY_STORAGE_KEY,
          JSON.stringify({ nombre: n, contacto: c }),
        );
      }
    } catch {}
  };

  const hasText = value.trim().length > 0;

  const submit = () => {
    const texto = value.trim();
    if (!texto) return;
    const cleanNombre = showIdentity ? nombre.trim() : "";
    const cleanContacto = showIdentity ? contacto.trim() : "";
    if (showIdentity) {
      persistIdentity(cleanNombre, cleanContacto);
    }
    onSubmit({
      texto,
      ...(cleanNombre ? { nombre: cleanNombre } : {}),
      ...(cleanContacto ? { contacto: cleanContacto } : {}),
    });
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    submit();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (hasText) submit();
    }
  };

  return (
    <div className="rd-composer-wrap">
      <label
        htmlFor={id}
        className={hideLabel ? "rd-sr-only" : "rd-composer-label"}
      >
        {label}
      </label>
      <form
        onSubmit={handleSubmit}
        className={compact ? "rd-composer rd-composer-compact" : "rd-composer"}
      >
        <textarea
          id={id}
          rows={rows}
          maxLength={2000}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="rd-composer-input"
        />

        {showIdentity ? (
          <div className="rd-composer-identity">
            <input
              id={`${id}-nombre`}
              type="text"
              maxLength={120}
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                persistIdentity(e.target.value, contacto);
              }}
              placeholder="Tu nombre (opcional)"
              aria-label="Tu nombre (opcional)"
              autoComplete="name"
              className="rd-composer-id-input"
            />
            <input
              id={`${id}-contacto`}
              type="text"
              maxLength={160}
              value={contacto}
              onChange={(e) => {
                setContacto(e.target.value);
                persistIdentity(nombre, e.target.value);
              }}
              placeholder="Correo o LinkedIn (opcional)"
              aria-label="Correo o LinkedIn (opcional)"
              autoComplete="email"
              className="rd-composer-id-input"
            />
          </div>
        ) : null}

        <div className="rd-composer-bar">
          <div className="rd-composer-left">
            <button
              type="button"
              onClick={() => setShowIdentity((prev) => !prev)}
              aria-expanded={showIdentity}
              className="rd-composer-id-toggle"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="8" cy="5.2" r="2.6" />
                <path d="M3.2 13.2c.6-2.2 2.4-3.4 4.8-3.4s4.2 1.2 4.8 3.4" />
              </svg>
              <span>
                {showIdentity
                  ? "Enviar de forma anónima"
                  : "Añadir nombre y contacto (opcional)"}
              </span>
            </button>
            {statusMessage ? (
              <p aria-live="polite" className="rd-composer-status">
                {statusMessage}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={!hasText}
            aria-label={submitLabel}
            title={submitLabel}
            className="rd-composer-submit"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 12.5V3.5" />
              <path d="M4.25 7.25L8 3.5l3.75 3.75" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
