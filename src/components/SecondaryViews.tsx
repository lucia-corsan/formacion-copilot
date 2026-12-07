import React, { Fragment, useState } from "react";
import { equipo } from "../data/equipo";
import { asset } from "./icons";
import { FeedbackComposer, type FeedbackSubmission } from "./FeedbackComposer";

export function EquipoView({
  onEnviarPropuesta,
}: {
  onEnviarPropuesta: (submission: FeedbackSubmission) => void;
}) {
  const [propuesta, setPropuesta] = useState("");
  const [enviada, setEnviada] = useState(false);

  const enviar = (submission: FeedbackSubmission) => {
    if (!submission.texto) return;
    onEnviarPropuesta(submission);
    setPropuesta("");
    setEnviada(true);
  };

  const irAColaborar = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("colaborar");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    const campo = document.getElementById("collab-msg");
    if (campo instanceof HTMLTextAreaElement) campo.focus({ preventScroll: true });
  };

  return (
    <main
      data-screen-label="Cómo contribuir"
      className="equipo-page"
      style={{ flex: 1, background: "#ffffff" }}
    >
      <section className="equipo-hero" aria-labelledby="equipo-title">
        <div className="equipo-hero-copy">
          <h1 id="equipo-title" className="equipo-hero-heading">
            Quién construye este plan.
          </h1>
          <p className="equipo-hero-lead">
            Un proyecto colaborativo creado por personas de Microsoft para que
            cualquier equipo le pierda el miedo a Copilot y lo use en su trabajo
            diario, píldora a píldora.
          </p>
        </div>

        <a
          href="#colaborar"
          onClick={irAColaborar}
          className="equipo-hero-btn"
        >
          <span>Sumarme al equipo</span>
          <svg
            className="equipo-hero-chevron"
            width="18"
            height="18"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3.5 6L8 10.5 12.5 6" />
          </svg>
        </a>
      </section>

      <div className="equipo-content">
        <section aria-labelledby="equipo-colaboradores-title">
          <header className="equipo-section-header">
            <h2 id="equipo-colaboradores-title" className="equipo-section-heading">
              Colaboradores
            </h2>
            <p className="equipo-section-lead">
              De momento arrancamos con una persona y espacio abierto para sumar más voces.
            </p>
          </header>

          <div className="equipo-team-grid">
            {equipo.map((m) => (
              <article key={m.nombre} className="equipo-card">
                <div className="equipo-card-media equipo-card-media-member">
                  <div className="equipo-card-media-inner">
                    {m.foto ? (
                      <div className="equipo-avatar">
                        <img
                          src={asset(m.foto)}
                          alt={m.nombre}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            transform: "scale(1.1)",
                            transformOrigin: m.fotoOrigin || "50% 35%",
                            display: "block",
                          }}
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="equipo-avatar equipo-avatar-initials"
                        style={{
                          background: m.colorFondo || "#EFF6FC",
                          color: m.colorTexto || "#0078D4",
                        }}
                      >
                        {m.iniciales || m.nombre.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                </div>

                <div className="equipo-card-body">
                  <div>
                    <h3 className="equipo-card-name">{m.nombre}</h3>
                    <p className="equipo-card-role">{m.rol}</p>
                  </div>

                  <p className="equipo-card-bio">{m.bio}</p>

                  <div className="equipo-card-foot">
                    <span className="equipo-card-area">{m.area}</span>
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="equipo-outline-btn"
                    >
                      LinkedIn ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}

            <article className="equipo-card equipo-card-open">
              <div className="equipo-card-media equipo-card-media-open" aria-hidden="true">
                <div className="equipo-card-media-inner">
                  <div className="equipo-open-circle">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="equipo-card-body">
                <div>
                  <h3 className="equipo-card-name">Tu sitio está aquí</h3>
                  <p className="equipo-card-role">Colaboración abierta</p>
                </div>

                <p className="equipo-card-bio">
                  ¿Usas Copilot, Agentes o Cowork con clientes y quieres aportar
                  una píldora, un reto práctico o revisar contenido? Súmate al
                  proyecto.
                </p>

                <div className="equipo-card-foot equipo-card-foot-start">
                  <a
                    href="https://www.linkedin.com/in/luciacordero/"
                    target="_blank"
                    rel="noreferrer"
                    className="nav-cta"
                    style={{ textDecoration: "none", height: "40px" }}
                  >
                    <span>Escribir a Lucía ↗</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="colaborar" className="equipo-collab-grid">
          <div className="equipo-panel">
            <h3 className="equipo-panel-title">Cómo puedes colaborar</h3>
            <ul className="equipo-collab-list">
              {[
                {
                  titulo: "Grabar o redactar una píldora",
                  desc: "Comparte un caso real de 3 a 8 minutos en Fundamentos, Agentes o Cowork.",
                },
                {
                  titulo: "Aportar prompts y archivos de práctica",
                  desc: "Suma ejemplos probados y documentos de prueba en Word, Excel o PowerPoint.",
                },
                {
                  titulo: "Proponer temas o revisar contenido",
                  desc: "Ayuda a mantener las píldoras actualizadas conforme evoluciona Copilot.",
                },
              ].map((item) => (
                <li key={item.titulo} className="equipo-collab-item">
                  <span className="equipo-collab-item-title">{item.titulo}</span>
                  <span className="equipo-collab-item-desc">{item.desc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="equipo-panel">
            <div>
              <h3 className="equipo-panel-title">Propón una píldora o súmate</h3>
              <p className="equipo-panel-sub">
                Cuéntanos qué tema echas en falta o en qué parte te gustaría
                participar.
              </p>
            </div>

            <div className="equipo-field">
              <FeedbackComposer
                id="collab-msg"
                label="Tu idea o propuesta"
                value={propuesta}
                onChange={(v) => {
                  setPropuesta(v);
                  if (enviada) setEnviada(false);
                }}
                onSubmit={enviar}
                placeholder="Ej.: me gustaría colaborar con una píldora sobre agentes en SharePoint..."
                submitLabel="Enviar propuesta"
                statusMessage={enviada ? "Propuesta registrada." : undefined}
                rows={3}
                defaultIdentityOpen
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export function CertificadoView({
  totalPildoras,
  nombreCert,
  fechaHoy,
  onSetNombre,
  onVolver,
  onImprimir,
  onLinkedIn,
}: {
  totalPildoras: number;
  nombreCert: string;
  fechaHoy: string;
  onSetNombre: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onVolver: () => void;
  onImprimir: () => void;
  onLinkedIn: () => void;
}) {
  return (
    <div
      data-screen-label="Certificado"
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "40px 24px 64px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <button
        onClick={onVolver}
        className="no-print"
        style={{
          alignSelf: "flex-start",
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
        Volver
      </button>
      <div
        className="no-print"
        style={{ display: "flex", flexDirection: "column", gap: "6px" }}
      >
        <label
          htmlFor="cert-nombre-input"
          style={{ fontSize: "13.5px", fontWeight: 600, color: "#323130" }}
        >
          Nombre en el certificado
        </label>
        <div
          className="cert-controls"
          style={{ display: "flex", gap: "12px", alignItems: "center" }}
        >
          <input
            id="cert-nombre-input"
            value={nombreCert}
            onChange={onSetNombre}
            placeholder="Ej.: Ana García"
            style={{
              flex: 1,
              fontFamily: "inherit",
              fontSize: "15px",
              color: "#201F1E",
              border: "1px solid #C8C6C4",
              borderRadius: "4px",
              padding: "10px 14px",
            }}
          />
          <button
            onClick={onImprimir}
            className="hv4"
            style={{
              background: "#0078D4",
              color: "#fff",
              border: "none",
              fontFamily: "inherit",
              fontSize: "14px",
              fontWeight: 600,
              padding: "11px 22px",
              borderRadius: "4px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Imprimir / Guardar PDF
          </button>
          <button
            onClick={onLinkedIn}
            className="hv5"
            style={{
              background: "#0A66C2",
              color: "#fff",
              border: "none",
              fontFamily: "inherit",
              fontSize: "14px",
              fontWeight: 600,
              padding: "11px 22px",
              borderRadius: "4px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Compartir en LinkedIn
          </button>
        </div>
      </div>
      <div
        style={{
          background: "#fff",
          border: "1px solid #EDEBE9",
          padding: "56px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          textAlign: "center",
          position: "relative",
          boxShadow: "0 2px 8px rgba(0,0,0,.06)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            display: "flex",
          }}
        >
          <div style={{ flex: 1, background: "#F25022" }} />
          <div style={{ flex: 1, background: "#7FBA00" }} />
          <div style={{ flex: 1, background: "#00A4EF" }} />
          <div style={{ flex: 1, background: "#FFB900" }} />
        </div>
        <img
          src={asset("/img/copilot-logo.png")}
          alt="Copilot"
          style={{ height: "40px" }}
        />
        <span
          style={{
            fontSize: "15px",
            fontWeight: 600,
            color: "#605E5C",
          }}
        >
          Certificado de finalización
        </span>
        <span
          style={{
            fontSize: "32px",
            fontWeight: 700,
            color: "#201F1E",
            borderBottom: "2px solid #EDEBE9",
            padding: "0 24px 10px",
            minWidth: "min(320px, 100%)",
          }}
        >
          {nombreCert || "Tu nombre"}
        </span>
        <p
          style={{
            margin: 0,
            fontSize: "16px",
            lineHeight: 1.6,
            color: "#323130",
            maxWidth: "520px",
          }}
        >
          ha completado el{" "}
          <strong>Plan Formativo sobre los fundamentos de Copilot</strong>,
          tanto en el Chat como en las aplicaciones de Microsoft 365, con{" "}
          {totalPildoras} píldoras prácticas.
        </p>
        <div style={{ display: "flex", gap: "6px" }}>
          <div style={{ width: "14px", height: "14px", background: "#F25022" }} />
          <div style={{ width: "14px", height: "14px", background: "#7FBA00" }} />
          <div style={{ width: "14px", height: "14px", background: "#00A4EF" }} />
          <div style={{ width: "14px", height: "14px", background: "#FFB900" }} />
        </div>
        <span style={{ fontSize: "14px", color: "#605E5C" }}>{fechaHoy}</span>
        <span style={{ fontSize: "11px", color: "#A19F9D", maxWidth: "480px" }}>
          Contenido formativo creado por empleados de Microsoft. Este
          certificado es un reconocimiento informal de participación y no
          constituye una certificación oficial de Microsoft Corporation.
        </span>
      </div>
    </div>
  );
}

export function CelebracionModal({
  totalPildoras,
  onCerrar,
  onCertificado,
  onLinkedIn,
}: {
  totalPildoras: number;
  onCerrar: () => void;
  onCertificado: () => void;
  onLinkedIn: () => void;
}) {
  const confeti = [
    { left: "8%", w: 9, h: 14, bg: "#F25022", dur: "2.8s", delay: "0s" },
    { left: "22%", w: 8, h: 8, bg: "#7FBA00", dur: "3.4s", delay: ".5s", round: true },
    { left: "37%", w: 10, h: 10, bg: "#00A4EF", dur: "2.5s", delay: "1.1s" },
    { left: "52%", w: 8, h: 13, bg: "#FFB900", dur: "3.1s", delay: ".2s" },
    { left: "66%", w: 9, h: 9, bg: "#F25022", dur: "2.9s", delay: "1.6s", round: true },
    { left: "78%", w: 8, h: 14, bg: "#7FBA00", dur: "3.6s", delay: ".8s" },
    { left: "90%", w: 10, h: 10, bg: "#00A4EF", dur: "2.6s", delay: "1.3s" },
  ];
  return (
    <div
      className="no-print"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(32,31,30,.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "44px 40px",
          maxWidth: "520px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "18px",
          textAlign: "center",
          animation: "celebrar .35s ease-out",
          boxShadow: "0 24px 64px rgba(0,0,0,.35)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {confeti.map((c, idx) => (
            <Fragment key={idx}>
              <span
                style={{
                  position: "absolute",
                  top: "-10px",
                  left: c.left,
                  width: `${c.w}px`,
                  height: `${c.h}px`,
                  borderRadius: c.round ? "50%" : undefined,
                  background: c.bg,
                  animation: `confeti ${c.dur} linear infinite ${c.delay}`,
                }}
              />
            </Fragment>
          ))}
        </div>
        <button
          onClick={onCerrar}
          aria-label="Cerrar"
          style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            background: "none",
            border: "none",
            fontSize: "18px",
            color: "#605E5C",
            cursor: "pointer",
          }}
        >
          ✕
        </button>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: "6px",
          }}
        >
          <div style={{ width: "26px", height: "26px", background: "#F25022" }} />
          <div style={{ width: "26px", height: "26px", background: "#7FBA00" }} />
          <div style={{ width: "26px", height: "26px", background: "#00A4EF" }} />
          <div style={{ width: "26px", height: "26px", background: "#FFB900" }} />
        </div>
        <h2 style={{ margin: 0, fontSize: "26px", fontWeight: 700, color: "#201F1E" }}>
          ¡Enhorabuena, mosaico completado!
        </h2>
        <p style={{ margin: 0, fontSize: "15.5px", lineHeight: 1.5, color: "#605E5C" }}>
          Has terminado las {totalPildoras} píldoras del Plan Formativo de
          Copilot.
        </p>
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "6px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            onClick={onCertificado}
            className="hv4"
            style={{
              background: "#0078D4",
              color: "#fff",
              border: "none",
              fontFamily: "inherit",
              fontSize: "15px",
              fontWeight: 600,
              padding: "12px 24px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Ver mi certificado
          </button>
          <button
            onClick={onLinkedIn}
            className="hv5"
            style={{
              background: "#0A66C2",
              color: "#fff",
              border: "none",
              fontFamily: "inherit",
              fontSize: "15px",
              fontWeight: 600,
              padding: "12px 24px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Compartir en LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
}

export type TrackProgress = {
  id: string;
  nombre: string;
  total: number;
  completadas: number;
};

export function TrackCelebrationModal({
  trackCompletado,
  tracks,
  onClose,
  onOpenTrack,
}: {
  trackCompletado: string;
  tracks: TrackProgress[];
  onClose: () => void;
  onOpenTrack: (trackId: string) => void;
}) {
  const confeti = [
    { left: "9%", color: "#F25022", delay: "0s" },
    { left: "23%", color: "#7FBA00", delay: ".3s" },
    { left: "39%", color: "#00A4EF", delay: ".7s" },
    { left: "56%", color: "#FFB900", delay: ".2s" },
    { left: "72%", color: "#C239B3", delay: ".5s" },
    { left: "89%", color: "#00A4EF", delay: ".9s" },
  ];

  return (
    <div className="track-celebration-backdrop">
      <section
        className="track-celebration"
        role="dialog"
        aria-modal="true"
        aria-labelledby="track-celebration-title"
      >
        <div className="track-celebration-confetti" aria-hidden="true">
          {confeti.map((piece, idx) => (
            <span
              key={idx}
              style={{
                left: piece.left,
                background: piece.color,
                animationDelay: piece.delay,
              }}
            />
          ))}
        </div>
        <button
          type="button"
          className="track-celebration-close"
          onClick={onClose}
          aria-label="Cerrar"
        >
          ×
        </button>

        <div className="track-celebration-check" aria-hidden="true">
          ✓
        </div>
        <p className="track-celebration-eyebrow">Recorrido completado</p>
        <h2 id="track-celebration-title">
          ¡Enhorabuena! Has completado {trackCompletado}
        </h2>
        <p className="track-celebration-lead">
          Ya tienes un track terminado. Elige otro para seguir aprendiendo:
        </p>

        <div className="track-celebration-grid">
          {tracks.map((track) => {
            const isComplete = track.completadas === track.total;
            const hasProgress = track.completadas > 0;
            const actionLabel = isComplete
              ? "Repasar recorrido"
              : hasProgress
                ? "Continuar recorrido"
                : "Empezar recorrido";
            return (
              <button
                type="button"
                key={track.id}
                className={`track-celebration-card${isComplete ? " is-complete" : ""}`}
                onClick={() => onOpenTrack(track.id)}
              >
                <span className="track-celebration-card-status">
                  {isComplete ? "✓ Completado" : hasProgress ? "En curso" : "Por empezar"}
                </span>
                <img
                  src={asset(`/img/track-${track.id}.svg`)}
                  alt=""
                  loading="lazy"
                />
                <span className="track-celebration-card-name">{track.nombre}</span>
                <span className="track-celebration-card-action">
                  {actionLabel} <span aria-hidden="true">→</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
