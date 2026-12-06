import React, { Fragment } from "react";
import { asset } from "./icons";

export function EquipoView() {
  return (
    <div
      data-screen-label="El equipo"
      style={{
        maxWidth: "680px",
        margin: "0 auto",
        padding: "64px 24px 88px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(0,0,0,.10)",
        }}
      >
        <img
          src={asset("/img/lucia.png")}
          alt="Lucía"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "scale(1.10)",
            transformOrigin: "52% 32%",
          }}
        />
      </div>
      <h1 style={{ margin: 0, fontSize: "34px", fontWeight: 700, color: "#201F1E" }}>
        Hola, soy Lucía
      </h1>
      <p
        style={{
          margin: 0,
          fontSize: "17px",
          lineHeight: 1.6,
          color: "#605E5C",
          maxWidth: "480px",
        }}
      >
        Trabajo en Microsoft ayudando a clientes como tú a sacar partido a M365
        Copilot. He creado este plan formativo para que le pierdas el miedo y lo
        conviertas en tu mejor compañero de trabajo, píldora a píldora.
      </p>
      <p style={{ margin: 0, fontSize: "15px", lineHeight: 1.5, color: "#605E5C" }}>
        ¿Dudas, ideas o ganas de contarme cómo te va con Copilot?
      </p>
      <a
        href="https://www.linkedin.com/in/luciacordero/"
        target="_blank"
        rel="noreferrer"
        className="hv4"
        style={{
          fontSize: "15px",
          fontWeight: 600,
          color: "#fff",
          background: "#0078D4",
          textDecoration: "none",
          padding: "12px 26px",
          borderRadius: "4px",
        }}
      >
        LinkedIn
      </a>
    </div>
  );
}

export function ProxView({
  titulo,
  texto,
  onInteres,
  onVolver,
}: {
  titulo: string;
  texto: string;
  onInteres: () => void;
  onVolver: () => void;
}) {
  return (
    <div
      data-screen-label="Próximamente"
      style={{
        maxWidth: "680px",
        margin: "0 auto",
        padding: "64px 24px 88px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "250px",
          height: "230px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        <img
          src={asset("/img/copilot-trabajando.png")}
          alt="Copilot trabajando"
          style={{ height: "220px" }}
        />
      </div>
      <h1
        style={{
          margin: 0,
          fontSize: "36px",
          lineHeight: 1.15,
          fontWeight: 700,
          color: "#201F1E",
        }}
      >
        {titulo}
      </h1>
      <p
        style={{
          margin: 0,
          fontSize: "17px",
          lineHeight: 1.55,
          color: "#605E5C",
          maxWidth: "480px",
        }}
      >
        {texto}
      </p>
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "10px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <button
          onClick={onInteres}
          className="hv4"
          style={{
            background: "#0078D4",
            color: "#fff",
            border: "none",
            fontFamily: "inherit",
            fontSize: "15px",
            fontWeight: 600,
            padding: "12px 26px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Me interesa este bloque
        </button>
        <button
          onClick={onVolver}
          className="hv0"
          style={{
            background: "#fff",
            color: "#323130",
            border: "1px solid #8A8886",
            fontFamily: "inherit",
            fontSize: "15px",
            fontWeight: 600,
            padding: "12px 26px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Volver a Fundamentos
        </button>
      </div>
    </div>
  );
}

export function ChuletaView({
  grupos,
  onVolver,
  onImprimir,
  onCopiar,
}: {
  grupos: {
    nombre: string;
    color: string;
    items: { numTxt: string; titulo: string; listaPrompts: string[] }[];
  }[];
  onVolver: () => void;
  onImprimir: () => void;
  onCopiar: (texto: string) => void;
}) {
  return (
    <div
      data-screen-label="Chuleta de prompts"
      style={{
        maxWidth: "860px",
        margin: "0 auto",
        padding: "40px 24px 64px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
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
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "30px", fontWeight: 700, color: "#201F1E" }}>
          Chuleta de prompts
        </h1>
        <button
          onClick={onImprimir}
          className="no-print hv4"
          style={{
            background: "#0078D4",
            color: "#fff",
            border: "none",
            fontFamily: "inherit",
            fontSize: "14px",
            fontWeight: 600,
            padding: "10px 20px",
            borderRadius: "4px",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          Imprimir / Guardar PDF
        </button>
      </div>
      {grupos.map((g, gIdx) => (
        <div
          key={gIdx}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            breakInside: "avoid",
          }}
        >
          <div
            style={{
              borderBottom: "1px solid #D2D0CE",
              paddingBottom: "8px",
            }}
          >
            <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#201F1E" }}>
              {g.nombre}
            </h2>
          </div>
          {g.items.map((p, pIdx) => (
            <div
              key={pIdx}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                breakInside: "avoid",
              }}
            >
              <span style={{ fontSize: "14px", fontWeight: 700, color: "#323130" }}>
                {p.numTxt} · {p.titulo}
              </span>
              {p.listaPrompts.map((tx, txIdx) => (
                <div
                  key={txIdx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    fontSize: "13.5px",
                    lineHeight: 1.5,
                    color: "#201F1E",
                    background: "#F3F2F1",
                    border: "1px solid #EDEBE9",
                    borderRadius: "4px",
                    padding: "8px 12px",
                    fontFamily: "'Cascadia Code','Consolas',monospace",
                  }}
                >
                  <span>{tx}</span>
                  <button
                    onClick={() => onCopiar(tx)}
                    className="no-print hv0"
                    style={{
                      background: "#fff",
                      border: "1px solid #C8C6C4",
                      borderRadius: "4px",
                      fontFamily: "Segoe UI, system-ui, sans-serif",
                      fontSize: "12px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Copiar
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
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
          alt="Microsoft Copilot"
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
          <strong>Plan Formativo sobre los fundamentos de M365 Copilot</strong>,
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
          Has terminado las {totalPildoras} píldoras del Plan Formativo de M365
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
