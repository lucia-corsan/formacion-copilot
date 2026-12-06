import React, { useEffect, useState } from "react";
import { COPILOT_CHAT_URL, type ArchivoPractica, type Pildora } from "../data/plan";
import { track } from "../lib/analytics";
import { APP_ICONS, asset, glosificar } from "./icons";

const SPEEDS = [1, 1.25, 1.5, 2];

type Props = {
  raw: Pildora;
  grupoNombre: string;
  selDone: boolean;
  finDeVideo: boolean;
  hayPrev: boolean;
  hayNext: boolean;
  copiadoKey: string | null;
  glosAbierto?: string | null;
  playbackRate: number;
  archivos: ArchivoPractica[];
  videoEl: React.ReactNode;
  onToggleGlos: (id: string) => void;
  onVolver: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleCompletar: () => void;
  onCompletarYSiguiente: () => void;
  onCerrarFinVideo: () => void;
  onCopiarPrompt: (texto: string, idx: number) => void;
  onIrChuleta: () => void;
  onChangeSpeed: (rate: number) => void;
  onCompartirEnlace: () => void;
  onNotify: (msg: string) => void;
};

export function PildoraDetail({
  raw,
  grupoNombre,
  selDone,
  finDeVideo,
  hayPrev,
  hayNext,
  copiadoKey,
  glosAbierto,
  playbackRate,
  archivos,
  videoEl,
  onToggleGlos,
  onVolver,
  onPrev,
  onNext,
  onToggleCompletar,
  onCompletarYSiguiente,
  onCerrarFinVideo,
  onCopiarPrompt,
  onIrChuleta,
  onChangeSpeed,
  onCompartirEnlace,
  onNotify,
}: Props) {
  const [quizSel, setQuizSel] = useState<number | null>(null);
  const [fbVote, setFbVote] = useState<"up" | "down" | null>(null);
  const [fbComment, setFbComment] = useState("");
  const [fbSent, setFbSent] = useState(false);

  useEffect(() => {
    setQuizSel(null);
    setFbComment("");
    setFbSent(false);
    try {
      const saved = localStorage.getItem("m365plan-fb-" + raw.id);
      setFbVote(saved === "up" || saved === "down" ? saved : null);
    } catch {
      setFbVote(null);
    }
  }, [raw.id]);

  const numTxt = String(raw.id).padStart(2, "0");

  const answerQuiz = (optIdx: number) => {
    setQuizSel(optIdx);
    const acierto = optIdx === raw.quiz.correcta;
    track("quiz_answered", {
      pildora_id: raw.id,
      pildora_titulo: raw.titulo,
      acierto,
      opcion: optIdx,
    });
  };

  const voteFeedback = (vote: "up" | "down") => {
    setFbVote(vote);
    try {
      localStorage.setItem("m365plan-fb-" + raw.id, vote);
    } catch {}
    track("pildora_feedback", {
      pildora_id: raw.id,
      pildora_titulo: raw.titulo,
      util: vote === "up",
    });
    onNotify("¡Gracias por tu valoración!");
  };

  const sendFeedbackComment = () => {
    const text = fbComment.trim();
    if (!text) return;
    track("pildora_feedback_comment", {
      pildora_id: raw.id,
      pildora_titulo: raw.titulo,
      util: fbVote === "up",
      comentario: text,
    });
    setFbSent(true);
    setFbComment("");
    onNotify("Comentario enviado. ¡Muchas gracias!");
  };

  const fileIcon = (nombre: string) => {
    const ext = (nombre.split(".").pop() || "").toLowerCase();
    const map: Record<string, string> = {
      doc: "word",
      docx: "word",
      xls: "excel",
      xlsx: "excel",
      csv: "excel",
      ppt: "powerpoint",
      pptx: "powerpoint",
      msg: "outlook",
      eml: "outlook",
    };
    const app = map[ext];
    return app ? (
      <img src={APP_ICONS[app]} alt="" style={{ width: 22, height: 22 }} />
    ) : (
      <span>📄</span>
    );
  };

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
            Fundamentos
          </button>
          <span aria-hidden="true">/</span>
          <span>{grupoNombre}</span>
          <span aria-hidden="true">/</span>
          <span style={{ color: "#323130", fontWeight: 600 }}>
            Píldora {numTxt}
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
          {glosificar(raw.titulo, glosAbierto, onToggleGlos)}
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
                  ¡Píldora terminada!
                </span>
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    flexWrap: "wrap",
                    justifyContent: "center",
                  }}
                >
                  {!selDone && hayNext ? (
                    <button
                      onClick={onCompletarYSiguiente}
                      className="hv6"
                      style={{
                        background: "#107C41",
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
                      Completar y siguiente
                    </button>
                  ) : null}
                  {!selDone ? (
                    <button
                      onClick={onToggleCompletar}
                      className={hayNext ? "hv0" : "hv6"}
                      style={{
                        background: hayNext ? "rgba(255,255,255,.15)" : "#107C41",
                        color: "#fff",
                        border: hayNext ? "1px solid rgba(255,255,255,.45)" : "none",
                        fontFamily: "inherit",
                        fontSize: "14.5px",
                        fontWeight: 600,
                        padding: "12px 20px",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Solo marcar completada
                    </button>
                  ) : null}
                  {selDone && hayNext ? (
                    <button
                      onClick={onNext}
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
                      Siguiente píldora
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
            {raw.subtitulos ? (
              <span>Subtítulos disponibles en el reproductor (CC).</span>
            ) : null}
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
            El resumen, los prompts, el reto y el test ya están disponibles.
          </span>
        </div>
      )}

      {/* Resumen en 20 segundos */}
      <div
        style={{
          background: "#EFF6FC",
          border: "1px solid #C7E0F4",
          borderRadius: "8px",
          padding: "18px 22px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "15px",
            fontWeight: 700,
            color: "#005A9E",
          }}
        >
          Resumen en 20 segundos
        </h2>
        <ul
          style={{
            margin: 0,
            paddingLeft: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            color: "#201F1E",
            fontSize: "15px",
            lineHeight: 1.5,
          }}
        >
          {raw.resumen.map((item, idx) => (
            <li key={idx}>{glosificar(item, glosAbierto, onToggleGlos)}</li>
          ))}
        </ul>
      </div>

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
              <li key={oIdx}>{glosificar(o, glosAbierto, onToggleGlos)}</li>
            ))}
          </ul>
        </div>
      </div>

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
            <span className="glos" tabIndex={0}>
              Prompts
              <i className="glos-i">i</i>
              <span className="glos-tip">
                <strong>Prompt</strong> = indicación o instrucción. Es el
                mensaje que escribes a Copilot pidiéndole algo. Cuanto más claro
                y concreto, mejor será la respuesta.
              </span>
            </span>{" "}
            para copiar y probar
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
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
              Abrir M365 Copilot ↗
            </a>
            <span
              onClick={onIrChuleta}
              className="hv7"
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#605E5C",
                cursor: "pointer",
              }}
            >
              Ver todos los prompts
            </span>
          </div>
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

      {/* Mini reto práctico */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #EDEBE9",
          borderRadius: "8px",
          padding: "20px 22px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          boxShadow: "0 1px 3px rgba(0,0,0,.04)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: "17px", fontWeight: 700, color: "#201F1E" }}>
            {raw.reto.titulo}
          </span>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "#107C41",
              background: "#DFF6DD",
              padding: "3px 10px",
              borderRadius: "999px",
            }}
          >
            Reto · {raw.reto.tiempo}
          </span>
        </div>
        <ol
          style={{
            margin: 0,
            paddingLeft: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            color: "#323130",
            fontSize: "15px",
            lineHeight: 1.5,
          }}
        >
          {raw.reto.pasos.map((paso, idx) => (
            <li key={idx}>{paso}</li>
          ))}
        </ol>
      </div>

      {/* Archivos de práctica */}
      {archivos.length > 0 ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <h2 style={{ margin: 0, fontSize: "21px", fontWeight: 700, color: "#201F1E" }}>
            Archivos de práctica
          </h2>
          <p style={{ margin: 0, fontSize: "15px", color: "#605E5C" }}>
            Descarga estos archivos de ejemplo para probar los prompts sin usar
            datos reales de tu empresa.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {archivos.map((a, aIdx) => (
              <a
                key={aIdx}
                href={asset(a.url)}
                download={a.nombre}
                onClick={() =>
                  track("practice_file_downloaded", {
                    pildora_id: raw.id,
                    archivo: a.nombre,
                  })
                }
                className="hv8"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  textDecoration: "none",
                  background: "#fff",
                  border: "1px solid #EDEBE9",
                  borderRadius: "6px",
                  padding: "14px 18px",
                  color: "#323130",
                }}
              >
                {fileIcon(a.nombre)}
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <span style={{ fontSize: "15.5px", fontWeight: 600 }}>
                    {a.nombre}
                  </span>
                  {a.descripcion ? (
                    <span style={{ fontSize: "13px", color: "#605E5C" }}>
                      {a.descripcion}
                    </span>
                  ) : null}
                </div>
                <span
                  style={{
                    marginLeft: "auto",
                    color: "#0078D4",
                    fontSize: "13px",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  Descargar
                </span>
              </a>
            ))}
          </div>
        </div>
      ) : null}

      {/* Micro-quiz de comprobación */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #EDEBE9",
          borderRadius: "8px",
          padding: "20px 22px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "19px", fontWeight: 700, color: "#201F1E" }}>
          Comprueba lo aprendido
        </h2>
        <p style={{ margin: 0, fontSize: "15.5px", fontWeight: 600, color: "#323130" }}>
          {raw.quiz.pregunta}
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {raw.quiz.opciones.map((opt, idx) => {
            const answered = quizSel !== null;
            const isCorrect = idx === raw.quiz.correcta;
            const isPicked = idx === quizSel;
            const cls = !answered
              ? "quiz-opt"
              : isCorrect
                ? "quiz-opt ok"
                : isPicked
                  ? "quiz-opt ko"
                  : "quiz-opt";
            return (
              <button
                key={idx}
                className={cls}
                onClick={() => answerQuiz(idx)}
              >
                <span style={{ fontWeight: 700 }}>
                  {answered
                    ? isCorrect
                      ? "✓"
                      : isPicked
                        ? "✕"
                        : "○"
                    : String.fromCharCode(65 + idx) + "."}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
        {quizSel !== null ? (
          <div
            style={{
              fontSize: "14px",
              lineHeight: 1.5,
              padding: "10px 14px",
              borderRadius: "6px",
              background:
                quizSel === raw.quiz.correcta ? "#DFF6DD" : "#FFF4CE",
              color: "#201F1E",
            }}
          >
            <strong>
              {quizSel === raw.quiz.correcta ? "Correcto. " : "No del todo. "}
            </strong>
            {raw.quiz.explicacion}
          </div>
        ) : null}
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

      {/* Feedback rápido 1 clic a PostHog */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #EDEBE9",
          borderRadius: "8px",
          padding: "16px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "15px", fontWeight: 600, color: "#323130" }}>
            ¿Te ha resultado útil esta píldora?
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => voteFeedback("up")}
              style={{
                fontFamily: "inherit",
                fontSize: "13.5px",
                fontWeight: 600,
                padding: "7px 14px",
                borderRadius: "4px",
                border:
                  fbVote === "up" ? "1px solid #107C41" : "1px solid #D2D0CE",
                background: fbVote === "up" ? "#DFF6DD" : "#fff",
                color: fbVote === "up" ? "#107C41" : "#323130",
                cursor: "pointer",
              }}
            >
              Sí, muy útil
            </button>
            <button
              onClick={() => voteFeedback("down")}
              style={{
                fontFamily: "inherit",
                fontSize: "13.5px",
                fontWeight: 600,
                padding: "7px 14px",
                borderRadius: "4px",
                border:
                  fbVote === "down" ? "1px solid #A4262C" : "1px solid #D2D0CE",
                background: fbVote === "down" ? "#FDE7E9" : "#fff",
                color: fbVote === "down" ? "#A4262C" : "#323130",
                cursor: "pointer",
              }}
            >
              Se puede mejorar
            </button>
          </div>
        </div>
        {fbVote && !fbSent ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              htmlFor="fb-comment-input"
              style={{ fontSize: "13px", fontWeight: 600, color: "#605E5C" }}
            >
              {fbVote === "down"
                ? "¿Qué mejorarías o qué echaste en falta? (opcional)"
                : "¿Qué te resultó más útil? (opcional)"}
            </label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <input
                id="fb-comment-input"
                value={fbComment}
                onChange={(e) => setFbComment(e.target.value)}
                style={{
                  flex: "1 1 220px",
                  fontFamily: "inherit",
                  fontSize: "13.5px",
                  padding: "8px 12px",
                  border: "1px solid #C8C6C4",
                  borderRadius: "4px",
                }}
              />
              <button
                onClick={sendFeedbackComment}
                className="hv4"
                style={{
                  background: "#0078D4",
                  color: "#fff",
                  border: "none",
                  fontFamily: "inherit",
                  fontSize: "13.5px",
                  fontWeight: 600,
                  padding: "8px 16px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Enviar comentario
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {/* Bottom completion & nav */}
      <div
        className="detail-footer-nav"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          borderTop: "1px solid #EDEBE9",
          paddingTop: "24px",
        }}
      >
        <button
          onClick={onToggleCompletar}
          style={{
            background: selDone ? "#DFF6DD" : "#107C41",
            color: selDone ? "#107C41" : "#fff",
            border: "1px solid #107C41",
            fontFamily: "inherit",
            fontSize: "15px",
            fontWeight: 600,
            padding: "11px 22px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {selDone ? "✓ Completada (desmarcar)" : "Marcar como completada"}
        </button>
        <div style={{ flex: 1 }} />
        {hayPrev ? (
          <button
            onClick={onPrev}
            className="hv0"
            style={{
              background: "#fff",
              color: "#323130",
              border: "1px solid #8A8886",
              fontFamily: "inherit",
              fontSize: "14px",
              fontWeight: 600,
              padding: "10px 18px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Anterior
          </button>
        ) : null}
        {hayNext ? (
          <button
            onClick={selDone ? onNext : onCompletarYSiguiente}
            className="hv4"
            style={{
              background: "#0078D4",
              color: "#fff",
              border: "1px solid #0078D4",
              fontFamily: "inherit",
              fontSize: "14px",
              fontWeight: 600,
              padding: "10px 18px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {selDone ? "Siguiente píldora" : "Completar y siguiente"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
