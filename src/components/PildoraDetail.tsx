import React, { useEffect, useState } from "react";
import { COPILOT_CHAT_URL, type Pildora } from "../data/plan";
import { track } from "../lib/analytics";
import { asset } from "./icons";

const SPEEDS = [1, 1.25, 1.5, 2];

type Props = {
  raw: Pildora;
  grupoNombre: string;
  paginaNombre: string;
  numero: string;
  selDone: boolean;
  finDeVideo: boolean;
  hayPrev: boolean;
  hayNext: boolean;
  copiadoKey: string | null;
  playbackRate: number;
  videoEl: React.ReactNode;
  onVolver: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleCompletar: () => void;
  onCerrarFinVideo: () => void;
  onCopiarPrompt: (texto: string, idx: number) => void;
  onChangeSpeed: (rate: number) => void;
  onCompartirEnlace: () => void;
};

export function PildoraDetail({
  raw,
  grupoNombre,
  paginaNombre,
  numero,
  selDone,
  finDeVideo,
  hayPrev,
  hayNext,
  copiadoKey,
  playbackRate,
  videoEl,
  onVolver,
  onPrev,
  onNext,
  onToggleCompletar,
  onCerrarFinVideo,
  onCopiarPrompt,
  onChangeSpeed,
  onCompartirEnlace,
}: Props) {
  const [labObjective, setLabObjective] = useState(true);
  const [labContext, setLabContext] = useState(false);
  const [labSource, setLabSource] = useState(false);
  const [labFormat, setLabFormat] = useState(false);
  const [labStarted, setLabStarted] = useState(false);

  useEffect(() => {
    setLabObjective(true);
    setLabContext(false);
    setLabSource(false);
    setLabFormat(false);
    setLabStarted(false);
  }, [raw.id]);

  return (
    <div
      className="detail-wrap"
      data-screen-label="Detalle de píldora"
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "32px 32px 64px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "28px",
      }}
    >
      {/* Top nav / breadcrumb */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <nav
          aria-label="Ruta de navegación"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            color: "#605E5C",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={onVolver}
            style={{
              background: "none",
              border: "none",
              fontFamily: "inherit",
              fontSize: "14px",
              fontWeight: 600,
              color: "#0078D4",
              cursor: "pointer",
              padding: "4px 0",
            }}
          >
            {paginaNombre}
          </button>
          <span aria-hidden="true">/</span>
          <span>{grupoNombre}</span>
          <span aria-hidden="true">/</span>
          <span style={{ color: "#323130", fontWeight: 600 }}>
            Píldora {numero}
          </span>
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            onClick={onCompartirEnlace}
            className="hv0"
            style={{
              background: "#fff",
              border: "1px solid #D2D0CE",
              borderRadius: "4px",
              fontFamily: "inherit",
              fontSize: "13px",
              fontWeight: 600,
              color: "#323130",
              padding: "6px 12px",
              cursor: "pointer",
            }}
          >
            Copiar enlace
          </button>
          {hayNext ? (
            <button
              onClick={onNext}
              style={{
                background: "none",
                border: "none",
                fontFamily: "inherit",
                fontSize: "14px",
                fontWeight: 600,
                color: "#0078D4",
                cursor: "pointer",
                padding: "4px 0",
              }}
            >
              Siguiente píldora
            </button>
          ) : null}
        </div>
      </div>

      {/* Header */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <h1
          className="detail-title"
          style={{
            margin: 0,
            fontSize: "30px",
            lineHeight: 1.18,
            fontWeight: 700,
            color: "#201F1E",
          }}
        >
          {raw.titulo}
        </h1>
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "#323130",
              background: "#F3F2F1",
              padding: "4px 10px",
              borderRadius: "4px",
            }}
          >
            {raw.dur}
          </span>
          <span
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "#323130",
              background: "#F3F2F1",
              padding: "4px 10px",
              borderRadius: "4px",
            }}
          >
            Nivel {raw.nivel}
          </span>
          <span
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: selDone ? "#107C41" : "#605E5C",
              background: selDone ? "#DFF6DD" : "#F3F2F1",
              padding: "4px 10px",
              borderRadius: "4px",
            }}
          >
            {selDone ? "✓ Completada" : "Pendiente"}
          </span>
        </div>
      </div>

      {/* Video + speed bar */}
      {raw.video ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div
            style={{
              aspectRatio: "16/9",
              borderRadius: "8px",
              overflow: "hidden",
              background: "#000",
              position: "relative",
              boxShadow: "0 4px 16px rgba(0,0,0,.10)",
            }}
          >
            {videoEl}
            {finDeVideo ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(22,22,29,.78)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "16px",
                  padding: "24px",
                  textAlign: "center",
                }}
              >
                <button
                  onClick={onCerrarFinVideo}
                  aria-label="Cerrar"
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "14px",
                    background: "none",
                    border: "none",
                    fontSize: "18px",
                    color: "rgba(255,255,255,.8)",
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>
                <span style={{ color: "#fff", fontSize: "21px", fontWeight: 700 }}>
                  Píldora terminada
                </span>
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}
                >
                  {!selDone ? (
                    <button
                      type="button"
                      onClick={onToggleCompletar}
                      className="hv6"
                      style={{
                        height: "42px",
                        background: "#107C41",
                        color: "#fff",
                        border: "none",
                        fontFamily: "inherit",
                        fontSize: "14.5px",
                        fontWeight: 600,
                        padding: "0 20px",
                        borderRadius: "10px",
                        cursor: "pointer",
                      }}
                    >
                      Marcar como completada
                    </button>
                  ) : null}
                  {hayNext ? (
                    <button
                      type="button"
                      onClick={onNext}
                      className="nav-cta"
                      style={{
                        height: "42px",
                        padding: "0 20px",
                        fontSize: "14.5px",
                      }}
                    >
                      <span>Siguiente píldora</span>
                    </button>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>

          {/* Barra de velocidad y nota de subtítulos */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "10px",
              fontSize: "13px",
              color: "#605E5C",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ fontWeight: 600 }}>Velocidad:</span>
              {SPEEDS.map((sp) => (
                <button
                  key={sp}
                  onClick={() => onChangeSpeed(sp)}
                  style={{
                    fontFamily: "inherit",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: "4px",
                    border:
                      playbackRate === sp
                        ? "1px solid #0078D4"
                        : "1px solid #D2D0CE",
                    background: playbackRate === sp ? "#EFF6FC" : "#fff",
                    color: playbackRate === sp ? "#0078D4" : "#323130",
                    cursor: "pointer",
                  }}
                >
                  {sp}x
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            borderRadius: "8px",
            border: "1px solid #EDEBE9",
            background: "#F3F2F1",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            padding: "40px 24px",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: "16px",
              fontWeight: 600,
              color: "#201F1E",
            }}
          >
            Vídeo en preparación
          </span>
          <span
            style={{
              fontSize: "14px",
              color: "#605E5C",
            }}
          >
            Los prompts, el reto y el test ya están disponibles.
          </span>
        </div>
      )}

      {/* Qué aprenderás */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <h2
          style={{
            margin: 0,
            fontSize: "20px",
            fontWeight: 700,
            color: "#201F1E",
          }}
        >
          Qué aprenderás
        </h2>
        <div
          style={{
            background: "#fff",
            border: "1px solid #EDEBE9",
            borderRadius: "8px",
            padding: "16px 20px",
          }}
        >
          <ul
            style={{
              margin: 0,
              paddingLeft: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              fontSize: "15px",
              color: "#323130",
              lineHeight: 1.5,
            }}
          >
            {raw.objetivos.map((o, oIdx) => (
              <li key={oIdx}>{o}</li>
            ))}
          </ul>
        </div>
      </div>

      {raw.id === 4 ? (
        <section className="prompt-lab" aria-labelledby="prompt-lab-title">
          <header className="prompt-lab-header">
            <div>
              <p className="prompt-lab-kicker">Laboratorio interactivo</p>
              <h2 id="prompt-lab-title">Construye una petición útil</h2>
            </div>
            <span className="prompt-lab-time">2 min</span>
          </header>
          <p className="prompt-lab-lead">
            Prueba cómo cambia una respuesta cuando añades los elementos clave
            de una petición. Todo sucede con datos ficticios.
          </p>

          <div className="prompt-lab-grid">
            <aside className="prompt-lab-controls">
              <p className="prompt-lab-controls-title">1. Añade información</p>
              <button
                type="button"
                className={`prompt-lab-option${labObjective ? " is-active" : ""}`}
                aria-pressed={labObjective}
                onClick={() => setLabObjective((value) => !value)}
              >
                <span className="prompt-lab-check">
                  {labObjective ? "✓" : "+"}
                </span>
                <span>
                  <strong>Objetivo</strong>
                  <small>Qué quieres conseguir</small>
                </span>
              </button>
              <button
                type="button"
                className={`prompt-lab-option${labContext ? " is-active" : ""}`}
                aria-pressed={labContext}
                onClick={() => setLabContext((value) => !value)}
              >
                <span className="prompt-lab-check">
                  {labContext ? "✓" : "+"}
                </span>
                <span>
                  <strong>Contexto</strong>
                  <small>Para quién y en qué situación</small>
                </span>
              </button>
              <button
                type="button"
                className={`prompt-lab-option${labSource ? " is-active" : ""}`}
                aria-pressed={labSource}
                onClick={() => setLabSource((value) => !value)}
              >
                <span className="prompt-lab-check">
                  {labSource ? "✓" : "+"}
                </span>
                <span>
                  <strong>Fuente</strong>
                  <small>Información que puede consultar</small>
                </span>
              </button>
              <button
                type="button"
                className={`prompt-lab-option${labFormat ? " is-active" : ""}`}
                aria-pressed={labFormat}
                onClick={() => setLabFormat((value) => !value)}
              >
                <span className="prompt-lab-check">
                  {labFormat ? "✓" : "+"}
                </span>
                <span>
                  <strong>Formato</strong>
                  <small>Cómo quieres recibir el resultado</small>
                </span>
              </button>
            </aside>

            <div className="prompt-lab-chat">
              <div className="prompt-lab-chatbar">
                <div className="prompt-lab-chatbar-brand">
                  <img src={asset("/img/copilot-logo.png")} alt="" />
                  <span>Copilot</span>
                </div>
                <span className="prompt-lab-demo">Vista de práctica</span>
              </div>

              <div className="prompt-lab-messages">
                <div className="prompt-lab-message prompt-lab-message-user">
                  <span className="prompt-lab-message-label">Tu petición</span>
                  <p>
                    {labObjective
                      ? "Resume los datos de ventas del equipo."
                      : "Hazme un resumen."}
                    {labContext
                      ? " Es para preparar una reunión semanal con responsables comerciales."
                      : ""}
                    {labSource
                      ? " Usa únicamente el archivo «Ventas_Q2.xlsx» adjunto."
                      : ""}
                    {labFormat
                      ? " Devuelve máximo 5 puntos, con riesgos y siguientes pasos."
                      : ""}
                  </p>
                </div>

                {labStarted ? (
                  <div className="prompt-lab-message prompt-lab-message-copilot">
                    <span className="prompt-lab-message-label">Respuesta simulada</span>
                    {labContext && labSource && labFormat ? (
                      <>
                        <p>
                          <strong>Resumen para la reunión comercial</strong>
                        </p>
                        <ul>
                          <li>Las ventas alcanzaron 1,84 M€ en el segundo trimestre.</li>
                          <li>La región Norte creció un 12 % frente al trimestre anterior.</li>
                          <li>El margen cayó 2 puntos en Sur por descuentos comerciales.</li>
                        </ul>
                        <p>
                          <strong>Riesgo:</strong> confirmar si los datos excluyen devoluciones.
                        </p>
                        <p>
                          <strong>Siguiente paso:</strong> revisar las 3 cuentas con mayor
                          caída antes de la reunión.
                        </p>
                      </>
                    ) : labObjective ? (
                      <>
                        <p>
                          Puedo ayudarte a resumir las ventas, pero necesito concretar
                          el resultado.
                        </p>
                        {labContext ? (
                          <p>El contexto de la reunión ya ayuda a definir el enfoque.</p>
                        ) : null}
                        {labSource ? (
                          <p>Usaré «Ventas_Q2.xlsx» como única fuente.</p>
                        ) : null}
                        {!labFormat ? (
                          <p>Añade el formato que necesitas para hacer la respuesta fácil de usar.</p>
                        ) : null}
                      </>
                    ) : (
                      <p>
                        ¿Qué datos quieres resumir y para qué necesitas el resultado?
                      </p>
                    )}
                  </div>
                ) : null}
              </div>

              <div className="prompt-lab-composer">
                <span>
                  {labObjective
                    ? "Resumen de ventas"
                    : "Describe tu tarea"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLabStarted(true);
                    track("interactive_prompt_lab_used", {
                      pildora_id: raw.id,
                      objetivo: labObjective,
                      contexto: labContext,
                      fuente: labSource,
                      formato: labFormat,
                    });
                  }}
                  aria-label="Enviar petición simulada"
                >
                  ↑
                </button>
              </div>
            </div>
          </div>

          {labStarted ? (
            <div
              className={`prompt-lab-feedback${labContext && labSource && labFormat ? " is-good" : ""}`}
            >
              <strong>
                {labContext && labSource && labFormat
                  ? "Petición completa"
                  : "Todavía puede mejorar"}
              </strong>
              <span>
                {labContext && labSource && labFormat
                  ? "Incluye objetivo, contexto, fuente y formato. También deja visible qué dato conviene verificar."
                  : [
                      labContext ? null : "Añade el contexto.",
                      labSource ? null : "Indica una fuente.",
                      labFormat ? null : "Define el formato.",
                    ]
                      .filter(Boolean)
                      .join(" ")}
              </span>
            </div>
          ) : null}
        </section>
      ) : null}

      {/* Prompts + botón Abrir Copilot */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "21px",
              fontWeight: 700,
              color: "#201F1E",
            }}
          >
            Prompts para copiar y probar
          </h2>
          <a
            href={COPILOT_CHAT_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              track("open_copilot_clicked", {
                pildora_id: raw.id,
                pildora_titulo: raw.titulo,
              })
            }
            className="hv4"
            style={{
              background: "#0078D4",
              color: "#fff",
              textDecoration: "none",
              fontSize: "13.5px",
              fontWeight: 600,
              padding: "7px 14px",
              borderRadius: "4px",
            }}
          >
            Abrir Copilot ↗
          </a>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {raw.prompts.map((texto, i) => {
            const copiado = copiadoKey === `${raw.id}-${i}`;
            return (
              <div
                key={i}
                className="prompt-row"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  background: "#201F1E",
                  borderRadius: "8px",
                  padding: "14px 18px",
                }}
              >
                <span
                  style={{
                    fontSize: "15.5px",
                    color: "#E1DFDD",
                    lineHeight: 1.55,
                    flex: 1,
                    fontFamily: "'Cascadia Code','Consolas',monospace",
                  }}
                >
                  {texto}
                </span>
                <button
                  onClick={() => onCopiarPrompt(texto, i)}
                  style={{
                    background: copiado ? "#107C41" : "#fff",
                    color: copiado ? "#fff" : "#201F1E",
                    border: "none",
                    fontFamily: "inherit",
                    fontSize: "13px",
                    fontWeight: 600,
                    padding: "7px 16px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    transition: "background .2s",
                  }}
                >
                  {copiado ? "✓ Copiado" : "Copiar"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recursos adicionales */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <h2 style={{ margin: 0, fontSize: "21px", fontWeight: 700, color: "#201F1E" }}>
          Recursos oficiales
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {raw.recursos.map((r, rIdx) => (
            <a
              key={rIdx}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                track("resource_clicked", {
                  pildora_id: raw.id,
                  recurso: r.titulo,
                  url: r.url,
                })
              }
              className="hv8"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                fontSize: "15.5px",
                fontWeight: 600,
                color: "#0078D4",
                textDecoration: "none",
                background: "#fff",
                border: "1px solid #EDEBE9",
                borderRadius: "6px",
                padding: "14px 18px",
              }}
            >
              <span>{r.titulo}</span>
              <span style={{ marginLeft: "auto", color: "#8A8886" }}>↗</span>
            </a>
          ))}
        </div>
      </div>

      {/* Navegación compacta */}
      <div
        className="detail-footer-nav"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          borderTop: "1px solid #e5e5e5",
          paddingTop: "24px",
        }}
      >
        <button
          type="button"
          aria-pressed={selDone}
          onClick={onToggleCompletar}
          style={{
            height: "42px",
            padding: "0 18px",
            borderRadius: "10px",
            background: selDone ? "#DFF6DD" : "#ffffff",
            color: selDone ? "#0b5a2e" : "#0a0a0a",
            border: selDone ? "1px solid #107C41" : "1px solid #d4d4d4",
            fontFamily: "inherit",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {selDone ? "✓ Completada" : "Marcar como completada"}
        </button>
        <div style={{ flex: 1 }} />
        <div className="detail-nav-links">
          {hayPrev ? (
            <button
              type="button"
              onClick={onPrev}
              className="detail-nav-link detail-nav-link-prev"
            >
              <svg
                className="detail-nav-arrow"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12.5 8h-9" />
                <path d="M7.25 4.25L3.5 8l3.75 3.75" />
              </svg>
              <span>Anterior</span>
            </button>
          ) : null}
          {hayNext ? (
            <button
              type="button"
              onClick={onNext}
              className="detail-nav-link detail-nav-link-next"
            >
              <span>Siguiente píldora</span>
              <svg
                className="detail-nav-arrow"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3.5 8h9" />
                <path d="M8.75 4.25L12.5 8l-3.75 3.75" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>

    </div>
  );
}
