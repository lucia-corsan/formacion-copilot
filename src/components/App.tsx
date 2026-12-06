import React from "react";
import { plan, type Pildora } from "../data/plan";
import { initAnalytics, track, trackPageview } from "../lib/analytics";
import { VideoTracker } from "../lib/videoTracking";
import { BASE_PATH, PILDORA_APP_ICON, asset } from "./icons";
import { PildoraDetail } from "./PildoraDetail";
import {
  CelebracionModal,
  CertificadoView,
  EquipoView,
} from "./SecondaryViews";

type Props = {
  initialVista?: string;
  initialPildoraId?: number;
  mostrarProgreso?: boolean;
  mostrarNiveles?: boolean;
};

type State = {
  vista: string;
  selId: number;
  completadas: number[];
  copiadoKey: string | null;
  toast: string | null;
  sugerencia: string;
  finVideo: number | null;
  nombreCert: string;
  celebracionCerrada: boolean;
  busqueda: string;
  playbackRate: number;
};

const BASE_TITLE = "Plan Formativo de Copilot";

function routePath(vista: string, selId: number): string {
  const b = BASE_PATH;
  if (vista === "fundamentos") {
    return `${b}/formacion/`;
  }
  if (vista === "detalle") {
    return `${b}/pildora/${String(selId).padStart(2, "0")}/`;
  }
  if (["equipo", "certificado", "agentes", "cowork"].includes(vista)) {
    return `${b}/${vista}/`;
  }
  return `${b}/`;
}

function pageTitle(vista: string, selId: number): string {
  if (vista === "detalle") {
    const p = plan.pildoras.find((x) => x.id === selId);
    if (p) {
      const numero = String(plan.pildoras.indexOf(p) + 1).padStart(2, "0");
      return `${numero} ${p.titulo} | ${BASE_TITLE}`;
    }
  }
  const map: Record<string, string> = {
    equipo: `El equipo | ${BASE_TITLE}`,
    certificado: `Mi certificado | ${BASE_TITLE}`,
    agentes: `Agentes | ${BASE_TITLE}`,
    cowork: `Cowork | ${BASE_TITLE}`,
  };
  return map[vista] || BASE_TITLE;
}

function parseLocation(): { vista: string; selId: number } | null {
  if (typeof window === "undefined") return null;
  let rel = window.location.pathname;
  if (BASE_PATH && rel.startsWith(BASE_PATH)) {
    rel = rel.slice(BASE_PATH.length);
  }
  rel = rel.replace(/^\/+|\/+$/g, "");
  if (!rel || rel === "formacion") return { vista: "fundamentos", selId: 1 };
  const m = rel.match(/^pildora\/(\d+)$/i);
  if (m) {
    const id = parseInt(m[1], 10);
    if (plan.pildoras.some((p) => p.id === id)) {
      return { vista: "detalle", selId: id };
    }
  }
  if (["equipo", "certificado", "agentes", "cowork"].includes(rel)) {
    return { vista: rel, selId: 1 };
  }
  return { vista: "fundamentos", selId: 1 };
}

export default class App extends React.Component<Props, State> {
  appsRef: React.RefObject<HTMLDivElement | null>;
  videoTrackers: Map<number, VideoTracker>;
  videoEl: HTMLVideoElement | null;
  videoId: number | null;
  _toastT?: ReturnType<typeof setTimeout>;
  _copyT?: ReturnType<typeof setTimeout>;
  _scrollAntes?: number;
  _posT?: number;

  constructor(props: Props) {
    super(props);
    this.appsRef = React.createRef();
    this.videoTrackers = new Map();
    this.videoEl = null;
    this.videoId = null;
    this.state = {
      vista: props.initialVista || "fundamentos",
      selId: props.initialPildoraId || 1,
      completadas: [],
      copiadoKey: null,
      toast: null,
      sugerencia: "",
      finVideo: null,
      nombreCert: "",
      celebracionCerrada: false,
      busqueda: "",
      playbackRate: 1,
    };
  }

  tracker(raw: Pildora): VideoTracker {
    let t = this.videoTrackers.get(raw.id);
    if (!t) {
      const g = plan.grupos.find((x) => x.id === raw.grupo);
      t = new VideoTracker({
        pildora_id: raw.id,
        pildora_titulo: raw.titulo,
        grupo: g ? g.nombre : raw.grupo,
        nivel: raw.nivel,
      });
      this.videoTrackers.set(raw.id, t);
    }
    return t;
  }

  flushVideo(isUnloading = false) {
    if (this.videoId != null) {
      const t = this.videoTrackers.get(this.videoId);
      if (t) t.flush(this.videoEl, isUnloading);
    }
    this.videoEl = null;
    this.videoId = null;
  }

  onHidden = () => {
    if (document.visibilityState === "hidden") this.flushVideo(true);
  };

  onPopState = () => {
    const parsed = parseLocation();
    if (!parsed) return;
    this.flushVideo();
    this.setState(
      { vista: parsed.vista, selId: parsed.selId, finVideo: null },
      () => {
        document.title = pageTitle(parsed.vista, parsed.selId);
        trackPageview(window.location.href);
      },
    );
  };

  pushRoute(vista: string, selId: number) {
    if (typeof window === "undefined") return;
    const target = routePath(vista, selId);
    if (window.location.pathname !== target) {
      window.history.pushState({ vista, selId }, "", target);
    }
    document.title = pageTitle(vista, selId);
    trackPageview(window.location.href);
  }

  showToast = (msg: string, ms = 2800) => {
    this.setState({ toast: msg });
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => this.setState({ toast: null }), ms);
  };

  componentDidMount() {
    initAnalytics();
    document.addEventListener("visibilitychange", this.onHidden);
    window.addEventListener("pagehide", this.onHidden);
    window.addEventListener("popstate", this.onPopState);

    let comp: number[] = [];
    let nombre = "";
    let cel = false;
    try {
      comp = JSON.parse(localStorage.getItem("m365plan-completadas") || "[]");
      nombre = localStorage.getItem("m365plan-nombre") || "";
      cel = !!localStorage.getItem("m365plan-celebrado");
    } catch {}

    // Restaurar progreso portable desde ?progreso=1,2,3
    try {
      const params = new URLSearchParams(window.location.search);
      const prog = params.get("progreso");
      if (prog) {
        const validIds = new Set(plan.pildoras.map((p) => p.id));
        const incoming = prog
          .split(",")
          .map((x) => parseInt(x.trim(), 10))
          .filter((id) => validIds.has(id));
        if (incoming.length > 0) {
          comp = Array.from(new Set([...comp, ...incoming])).sort(
            (a, b) => a - b,
          );
          localStorage.setItem("m365plan-completadas", JSON.stringify(comp));
          this.showToast(
            `Progreso restaurado: ${comp.length} ${comp.length === 1 ? "píldora" : "píldoras"}`,
            3400,
          );
          track("progress_restored_from_link", { total: comp.length });
        }
        params.delete("progreso");
        const cleanSearch = params.toString();
        const cleanUrl =
          window.location.pathname +
          (cleanSearch ? "?" + cleanSearch : "") +
          window.location.hash;
        window.history.replaceState(null, "", cleanUrl);
      }
    } catch {}

    this.setState({
      completadas: comp,
      nombreCert: nombre,
      celebracionCerrada: cel,
    });
  }

  componentWillUnmount() {
    this.flushVideo(true);
    document.removeEventListener("visibilitychange", this.onHidden);
    window.removeEventListener("pagehide", this.onHidden);
    window.removeEventListener("popstate", this.onPopState);
    clearTimeout(this._toastT);
    clearTimeout(this._copyT);
  }

  guardar(completadas: number[]) {
    const total = plan.pildoras.length;
    this.setState({ completadas });
    try {
      localStorage.setItem("m365plan-completadas", JSON.stringify(completadas));
      if (completadas.length < total) {
        localStorage.removeItem("m365plan-celebrado");
        this.setState({ celebracionCerrada: false });
      }
    } catch {}
  }

  abrir(id: number) {
    this.flushVideo();
    const p = plan.pildoras.find((x) => x.id === id);
    if (p) {
      const g = plan.grupos.find((x) => x.id === p.grupo);
      track("pildora_opened", {
        pildora_id: p.id,
        pildora_titulo: p.titulo,
        grupo: g ? g.nombre : p.grupo,
        nivel: p.nivel,
        completada: this.state.completadas.includes(p.id),
        desde: this.state.vista,
      });
    }
    if (this.state.vista !== "detalle") this._scrollAntes = window.scrollY;
    this.setState({ vista: "detalle", selId: id, finVideo: null });
    this.pushRoute("detalle", id);
    window.scrollTo(0, 0);
  }

  nav(vista: string) {
    this.flushVideo();
    track("section_viewed", { seccion: vista });
    this.setState({ vista, finVideo: null });
    this.pushRoute(vista, this.state.selId);
    window.scrollTo(0, 0);
  }

  volver = () => {
    this.flushVideo();
    const p = plan.pildoras.find((item) => item.id === this.state.selId);
    const group = p && plan.grupos.find((item) => item.id === p.grupo);
    const destino = group?.pagina || "fundamentos";
    this.setState({ vista: destino, finVideo: null });
    this.pushRoute(destino, this.state.selId);
    const y = this._scrollAntes || 0;
    requestAnimationFrame(() => window.scrollTo(0, y));
  };

  cerrarCeleb = () => {
    this.setState({ celebracionCerrada: true });
    try {
      localStorage.setItem("m365plan-celebrado", "1");
    } catch {}
  };

  marcarCompletada(raw: Pildora, forzarCompletar = false) {
    const { completadas } = this.state;
    const yaEstaba = completadas.includes(raw.id);
    if (forzarCompletar && yaEstaba) return;
    const nuevas = yaEstaba
      ? completadas.filter((x) => x !== raw.id)
      : [...completadas, raw.id];
    const ahora = !yaEstaba;
    const total = plan.pildoras.length;
    track("pildora_completion_toggled", {
      pildora_id: raw.id,
      pildora_titulo: raw.titulo,
      completada: ahora,
      total_completadas: nuevas.length,
    });
    if (ahora && nuevas.length === total) {
      track("course_completed", { total_pildoras: total });
    }
    this.guardar(nuevas);
  }

  desplazarCarrusel(dir: number) {
    const el = this.appsRef && this.appsRef.current;
    if (!el) return;
    const step = (el.clientWidth + 16) / 4;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  render() {
    const { grupos, pildoras } = plan;
    const {
      vista,
      selId,
      completadas,
      copiadoKey,
      toast,
      sugerencia,
      finVideo,
      nombreCert,
      celebracionCerrada,
      busqueda,
      playbackRate,
    } = this.state;

    const totalPildoras = pildoras.length;
    const ordinal = (id: number) =>
      String(pildoras.findIndex((p) => p.id === id) + 1).padStart(2, "0");
    const done = (id: number) => completadas.includes(id);
    const nDone = completadas.filter((id) =>
      pildoras.some((p) => p.id === id),
    ).length;
    const isCatalogView = ["fundamentos", "agentes", "cowork"].includes(vista);
    const pildorasVista = isCatalogView
      ? pildoras.filter(
          (p) =>
            plan.grupos.find((g) => g.id === p.grupo)?.pagina === vista,
        )
      : pildoras;
    const totalPildorasVista = pildorasVista.length;
    const nDoneVista = pildorasVista.filter((p) => done(p.id)).length;
    const siguiente =
      pildorasVista.find((p) => !done(p.id)) || pildorasVista[0] || pildoras[0];
    const totalMinVista = pildorasVista.reduce((acc, p) => acc + p.durMin, 0);

    const paginaDetalle =
      vista === "detalle"
        ? plan.grupos.find(
            (g) =>
              g.id ===
              plan.pildoras.find((p) => p.id === selId)?.grupo,
          )?.pagina
        : undefined;
    const paginaActiva =
      paginaDetalle || (vista === "certificado" ? "fundamentos" : vista);
    const tabStyle = (v: string) => ({
      color: paginaActiva === v
        ? "#0078D4"
        : "#605E5C",
      background: paginaActiva === v
        ? "#EFF6FC"
        : "transparent",
    });

    // Búsqueda en el catálogo actual
    const q = busqueda.trim().toLowerCase();
    const coincide = (p: Pildora) => {
      if (!q) return true;
      const haystack = [
        p.titulo,
        p.nivel,
        ...p.objetivos,
        ...p.resumen,
        ...p.prompts,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    };

    const gruposVista = grupos
      .filter((g) => g.pagina === vista)
      .map((g) => {
        const items = pildoras.filter((p) => p.grupo === g.id && coincide(p));
        const esCarrusel = items.length > 4 && !q;
        return { ...g, items, esCarrusel };
      })
      .filter((g) => g.items.length > 0);

    // Vista rápida del progreso del bloque actual
    const tileColors = ["#F25022", "#7FBA00", "#00A4EF", "#FFB900"];
    const tiles = pildorasVista.map((p, i) => {
      const esSig = p.id === siguiente.id && !done(p.id);
      const img = PILDORA_APP_ICON[p.id] || "";
      if (done(p.id)) {
        return {
          p,
          bg: tileColors[i % 4],
          fg: "#fff",
          border: "1px solid transparent",
          icono: "✓",
          img: "",
        };
      }
      if (esSig) {
        return {
          p,
          bg: "#EFF6FC",
          fg: "#0078D4",
          border: "1.5px solid #0078D4",
          icono: "▶",
          img: "",
        };
      }
      return {
        p,
        bg: "#fff",
        fg: "#605E5C",
        border: "1px solid #D2D0CE",
        icono: "",
        img,
      };
    });

    // Detalle actual
    const raw = pildoras.find((p) => p.id === selId) || pildoras[0];
    const grupoSel = grupos.find((g) => g.id === raw.grupo) || grupos[0];
    const selDone = done(raw.id);
    const rawIdx = pildoras.findIndex((p) => p.id === raw.id);
    const hayPrev = rawIdx > 0;
    const hayNext = rawIdx < pildoras.length - 1;

    const videoEl = raw.video ? (
      <video
        key={"video-" + raw.id}
        src={raw.video}
        controls
        preload="metadata"
        controlsList="nodownload"
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          background: "#000",
        }}
        ref={(el) => {
          if (el) {
            this.videoEl = el;
            this.videoId = raw.id;
            el.playbackRate = playbackRate;
          }
        }}
        onPlay={(e) => {
          e.currentTarget.playbackRate = this.state.playbackRate;
          this.tracker(raw).onPlay(e.currentTarget);
        }}
        onPause={(e) => this.tracker(raw).onPause(e.currentTarget)}
        onSeeked={(e) => this.tracker(raw).onSeeked(e.currentTarget)}
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = this.state.playbackRate;
          const t = parseFloat(
            localStorage.getItem("m365plan-pos-" + raw.id) || "0",
          );
          if (t > 1 && t < e.currentTarget.duration - 5) {
            e.currentTarget.currentTime = t;
          }
        }}
        onTimeUpdate={(e) => {
          this.tracker(raw).onTimeUpdate(e.currentTarget);
          const now = Date.now();
          if (!this._posT || now - this._posT > 3000) {
            this._posT = now;
            try {
              localStorage.setItem(
                "m365plan-pos-" + raw.id,
                String(e.currentTarget.currentTime),
              );
            } catch {}
          }
        }}
        onEnded={(e) => {
          this.tracker(raw).onEnded(e.currentTarget);
          try {
            localStorage.removeItem("m365plan-pos-" + raw.id);
          } catch {}
          this.setState({ finVideo: raw.id });
        }}
      >
        {raw.subtitulos ? (
          <track
            kind="captions"
            src={asset(raw.subtitulos)}
            srcLang="es"
            label="Español"
            default
          />
        ) : null}
      </video>
    ) : null;

    const compartirLinkedIn = () => {
      track("linkedin_share_clicked");
      window.open(
        "https://www.linkedin.com/sharing/share-offsite/?url=" +
          encodeURIComponent(window.location.origin + BASE_PATH + "/"),
        "_blank",
      );
    };

    const copiarEnlaceProgreso = () => {
      const url = `${window.location.origin}${BASE_PATH}/?progreso=${completadas.join(",")}`;
      navigator.clipboard.writeText(url).catch(() => {});
      track("progress_link_copied", { total_completadas: nDone });
      this.showToast(
        "Enlace de progreso copiado. Ábrelo en otro dispositivo para retomarlo.",
        3400,
      );
    };

    const copiarEnlacePildora = () => {
      const url = window.location.origin + routePath("detalle", raw.id);
      navigator.clipboard.writeText(url).catch(() => {});
      track("pildora_link_copied", {
        pildora_id: raw.id,
        pildora_titulo: raw.titulo,
      });
      this.showToast("Enlace directo a esta píldora copiado");
    };

    const enviarSugerencia = () => {
      const text = sugerencia.trim();
      if (!text) return;
      track("suggestion_submitted", { sugerencia: text });
      this.setState({ sugerencia: "" });
      this.showToast("Sugerencia registrada.");
    };

    const fechaHoy = new Date().toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#FAF9F8",
        }}
      >
        {/* NAV */}
        <header
          className="no-print"
          style={{
            background: "#fff",
            borderBottom: "1px solid #EDEBE9",
            position: "sticky",
            top: 0,
            zIndex: 50,
          }}
        >
          <div
            className="nav-inner"
            style={{
              maxWidth: "1400px",
              margin: "0 auto",
              padding: "0 32px",
              height: "58px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div
              onClick={() => this.nav("fundamentos")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "9px 9px",
                  gap: "2px",
                }}
              >
                <div style={{ width: 9, height: 9, background: "#F25022" }} />
                <div style={{ width: 9, height: 9, background: "#7FBA00" }} />
                <div style={{ width: 9, height: 9, background: "#00A4EF" }} />
                <div style={{ width: 9, height: 9, background: "#FFB900" }} />
              </div>
              <span
                style={{
                  fontSize: "15.5px",
                  fontWeight: 600,
                  color: "#201F1E",
                }}
              >
                Plan Formativo de Copilot
              </span>
            </div>

            <nav
              className="nav-tabs"
              style={{ display: "flex", alignItems: "center", gap: "4px" }}
            >
              {[
                { id: "fundamentos", label: "Fundamentos" },
                { id: "agentes", label: "Agentes" },
                { id: "cowork", label: "Cowork" },
                { id: "equipo", label: "El equipo" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => this.nav(t.id)}
                  className="hv0"
                  style={{
                    ...tabStyle(t.id),
                    border: "none",
                    fontFamily: "inherit",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    padding: "7px 12px",
                    borderRadius: "4px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>{t.label}</span>
                </button>
              ))}
            </nav>

            <div className="nav-copilot-logo" style={{ display: "flex", alignItems: "center" }}>
              <img
                src={asset("/img/copilot-logo.png")}
                alt="Copilot"
                style={{ height: "28px" }}
              />
            </div>
          </div>
        </header>

        {/* CATÁLOGOS */}
        {isCatalogView ? (
          <main style={{ flex: 1 }}>
            {/* HERO */}
            <section
              style={{
                background: "#fff",
                borderBottom: "1px solid #EDEBE9",
              }}
            >
              <div
                className="hero-inner"
                style={{
                  maxWidth: "1400px",
                  margin: "0 auto",
                  padding: "40px 32px",
                  display: "flex",
                  alignItems: "center",
                  gap: "48px",
                }}
              >
                <div
                  style={{
                    flex: "1 1 0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  <img
                    src={asset(`/img/track-${vista}.svg`)}
                    alt=""
                    className="hero-illustration"
                    style={{
                      height: "104px",
                      width: "auto",
                      alignSelf: "flex-start",
                    }}
                  />
                  <h1
                    className="hero-title"
                    style={{
                      margin: 0,
                      fontSize: "40px",
                      lineHeight: 1.12,
                      fontWeight: 700,
                      letterSpacing: "-.015em",
                      color: "#201F1E",
                    }}
                  >
                    {vista === "fundamentos"
                      ? "Domina los fundamentos de Copilot"
                      : vista === "agentes"
                        ? "Aprende a trabajar con agentes"
                        : "Trabaja con Copilot Cowork"}
                  </h1>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "17px",
                      lineHeight: 1.55,
                      color: "#605E5C",
                      maxWidth: "560px",
                    }}
                  >
                    {totalPildorasVista} píldoras ({totalMinVista} min en total)
                    con resumen, prompts copiables y retos prácticos.
                  </p>

                  {this.props.mostrarProgreso !== false ? (
                    <div
                      className="hero-actions"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        flexWrap: "wrap",
                        marginTop: "8px",
                      }}
                    >
                      <button
                        onClick={() => this.abrir(siguiente.id)}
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
                        {nDoneVista === 0
                          ? `Empezar por la píldora ${ordinal(siguiente.id)}`
                          : nDoneVista === totalPildorasVista
                            ? "Repasar desde el principio"
                            : `Continuar por la píldora ${ordinal(siguiente.id)}`}
                      </button>

                      {nDone > 0 ? (
                        <button
                          onClick={copiarEnlaceProgreso}
                          className="hv0"
                          style={{
                            background: "#fff",
                            border: "1px solid #D2D0CE",
                            borderRadius: "4px",
                            padding: "11px 16px",
                            fontFamily: "inherit",
                            fontSize: "14px",
                            fontWeight: 600,
                            color: "#323130",
                            cursor: "pointer",
                          }}
                        >
                          Guardar enlace de progreso
                        </button>
                      ) : null}

                      {nDone === totalPildoras ? (
                        <button
                          onClick={() => this.nav("certificado")}
                          className="hv6"
                          style={{
                            background: "#107C41",
                            color: "#fff",
                            border: "none",
                            borderRadius: "4px",
                            padding: "12px 20px",
                            fontFamily: "inherit",
                            fontSize: "14px",
                            fontWeight: 600,
                            cursor: "pointer",
                          }}
                        >
                          Ver certificado
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {/* Progreso del bloque */}
                <div
                  className="mosaic-panel"
                  style={{
                    flex: "0 0 360px",
                    background: "#FAF9F8",
                    border: "1px solid #EDEBE9",
                    borderRadius: "8px",
                    padding: "16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#201F1E",
                      }}
                    >
                      Progreso
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color:
                          nDoneVista === totalPildorasVista
                            ? "#107C41"
                            : "#605E5C",
                      }}
                    >
                      {nDoneVista} de {totalPildorasVista} completadas
                    </span>
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${vista === "fundamentos" ? 4 : 3}, 1fr)`,
                      gap: "8px",
                    }}
                  >
                    {tiles.map((t) => (
                      <button
                        key={t.p.id}
                        title={`Píldora ${ordinal(t.p.id)}: ${t.p.titulo}`}
                        onClick={() => this.abrir(t.p.id)}
                        className="hv1"
                        style={{
                          aspectRatio: "1 / 1",
                          padding: "4px",
                          borderRadius: "6px",
                          background: t.bg,
                          color: t.fg,
                          border: t.border,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "4px",
                          cursor: "pointer",
                          fontFamily: "inherit",
                        }}
                      >
                        {t.img ? (
                          <img
                            src={t.img}
                            alt=""
                            style={{ width: 16, height: 16, opacity: 0.7 }}
                          />
                        ) : t.icono ? (
                          <span style={{ fontSize: "15px", lineHeight: 1 }}>
                            {t.icono}
                          </span>
                        ) : null}
                        <span style={{ fontSize: "11.5px", fontWeight: 700 }}>
                          {ordinal(t.p.id)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* BUSCADOR */}
            <div
              className="section-wrap"
              style={{
                maxWidth: "1400px",
                margin: "0 auto",
                padding: "28px 32px 64px",
                display: "flex",
                flexDirection: "column",
                gap: "36px",
              }}
            >
              <div className="search-bar">
                <label
                  htmlFor="buscar-pildoras"
                  style={{
                    fontSize: "13.5px",
                    fontWeight: 600,
                    color: "#323130",
                    whiteSpace: "nowrap",
                  }}
                >
                  Buscar
                </label>
                <input
                  id="buscar-pildoras"
                  type="search"
                  className="search-input"
                  value={busqueda}
                  onChange={(e) => this.setState({ busqueda: e.target.value })}
                  placeholder="Ej.: Excel, Teams, correo"
                />
              </div>

              {gruposVista.length === 0 ? (
                <div
                  style={{
                    background: "#fff",
                    border: "1px solid #EDEBE9",
                    borderRadius: "8px",
                    padding: "40px 24px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <span style={{ fontSize: "16px", fontWeight: 600, color: "#201F1E" }}>
                    No hay píldoras que coincidan con esa búsqueda.
                  </span>
                  <button
                    onClick={() => this.setState({ busqueda: "" })}
                    className="hv4"
                    style={{
                      background: "#0078D4",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      padding: "9px 18px",
                      fontFamily: "inherit",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Ver todas las píldoras
                  </button>
                </div>
              ) : (
                gruposVista.map((g) => (
                  <section
                    key={g.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "16px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        gap: "12px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "baseline",
                          gap: "12px",
                          flexWrap: "wrap",
                        }}
                      >
                        <h2
                          style={{
                            margin: 0,
                            fontSize: "22px",
                            fontWeight: 700,
                            color: "#201F1E",
                          }}
                        >
                          {g.nombre}
                        </h2>
                        <span
                          style={{
                            fontSize: "14px",
                            color: "#605E5C",
                          }}
                        >
                          {g.meta}
                        </span>
                      </div>
                      {g.esCarrusel ? (
                        <div className="carousel-arrows" style={{ display: "flex", gap: "8px" }}>
                          <button
                            onClick={() => this.desplazarCarrusel(-1)}
                            aria-label="Anterior"
                            className="hv0"
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: "50%",
                              border: "1px solid #C8C6C4",
                              background: "#fff",
                              cursor: "pointer",
                              fontWeight: 700,
                            }}
                          >
                            ‹
                          </button>
                          <button
                            onClick={() => this.desplazarCarrusel(1)}
                            aria-label="Siguiente"
                            className="hv0"
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: "50%",
                              border: "1px solid #C8C6C4",
                              background: "#fff",
                              cursor: "pointer",
                              fontWeight: 700,
                            }}
                          >
                            ›
                          </button>
                        </div>
                      ) : null}
                    </div>

                    <div
                      ref={g.esCarrusel ? this.appsRef : undefined}
                      className={g.esCarrusel ? "carrusel" : "cards-grid"}
                      style={
                        g.esCarrusel
                          ? {
                              display: "flex",
                              gap: "16px",
                              overflowX: "auto",
                              paddingBottom: "6px",
                              scrollSnapType: "x proximity",
                            }
                          : {
                              display: "grid",
                              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                              gap: "16px",
                            }
                      }
                    >
                      {g.items.map((p) => {
                        const isDone = done(p.id);
                        const appIcon = PILDORA_APP_ICON[p.id];
                        return (
                          <article
                            key={p.id}
                            onClick={() => this.abrir(p.id)}
                            className="hv2"
                            style={{
                              flex: g.esCarrusel
                                ? "0 0 calc((100% - 48px) / 4)"
                                : undefined,
                              minWidth: g.esCarrusel ? "260px" : undefined,
                              scrollSnapAlign: "start",
                              background: "#fff",
                              border: "1px solid #EDEBE9",
                              borderRadius: "8px",
                              overflow: "hidden",
                              cursor: "pointer",
                              display: "flex",
                              flexDirection: "column",
                              boxShadow: "0 1px 3px rgba(0,0,0,.04)",
                            }}
                          >
                            {/* Portada limpia */}
                            <div className="card-cover">
                              {appIcon ? (
                                <img
                                  src={appIcon}
                                  alt=""
                                  style={{
                                    position: "absolute",
                                    top: 12,
                                    left: 12,
                                    width: 24,
                                    height: 24,
                                  }}
                                />
                              ) : null}
                              <span
                                style={{
                                  position: "absolute",
                                  top: 12,
                                  right: 12,
                                  background: "#fff",
                                  border: "1px solid #E1DFDD",
                                  color: "#323130",
                                  fontSize: "11.5px",
                                  fontWeight: 600,
                                  padding: "2px 8px",
                                  borderRadius: "4px",
                                }}
                              >
                                {p.dur}
                              </span>
                              {p.video ? (
                                <div className="play-badge">▶</div>
                              ) : (
                                <span
                                  style={{
                                    fontSize: "12.5px",
                                    fontWeight: 600,
                                    color: "#605E5C",
                                  }}
                                >
                                  Vídeo pendiente
                                </span>
                              )}
                            </div>

                            <div
                              style={{
                                padding: "16px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "8px",
                                flex: 1,
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  gap: "8px",
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    color: "#605E5C",
                                  }}
                                >
                                  Píldora {ordinal(p.id)}
                                </span>
                                {this.props.mostrarNiveles !== false ? (
                                  <span
                                    style={{
                                      fontSize: "11.5px",
                                      fontWeight: 600,
                                      color: "#605E5C",
                                      background: "#F3F2F1",
                                      padding: "2px 8px",
                                      borderRadius: "4px",
                                    }}
                                  >
                                    {p.nivel}
                                  </span>
                                ) : null}
                              </div>
                              <h3
                                style={{
                                  margin: 0,
                                  fontSize: "15.5px",
                                  lineHeight: 1.35,
                                  fontWeight: 700,
                                  color: "#201F1E",
                                }}
                              >
                                {p.titulo}
                              </h3>
                              <p
                                style={{
                                  margin: 0,
                                  fontSize: "13px",
                                  lineHeight: 1.45,
                                  color: "#605E5C",
                                }}
                              >
                                {p.objetivos[0]}
                              </p>
                              <div
                                style={{
                                  marginTop: "auto",
                                  paddingTop: "8px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  fontSize: "12.5px",
                                  fontWeight: 600,
                                  color: isDone ? "#107C41" : "#605E5C",
                                }}
                              >
                                <span>
                                  {isDone ? "✓ Completada" : "Pendiente"}
                                </span>
                                <span style={{ color: "#0078D4" }}>
                                  Ver píldora
                                </span>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                ))
              )}

              {/* Buzón de sugerencias (envía a PostHog sin abrir mailto) */}
              <div
                style={{
                  background: "#fff",
                  border: "1px solid #EDEBE9",
                  borderRadius: "8px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <label
                  htmlFor="sugerencia-input"
                  style={{
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "#201F1E",
                  }}
                >
                  ¿Falta algún tema?
                </label>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <input
                    id="sugerencia-input"
                    value={sugerencia}
                    onChange={(e) => this.setState({ sugerencia: e.target.value })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") enviarSugerencia();
                    }}
                    placeholder="Ej.: Copilot en OneNote, automatizar informes semanales"
                    style={{
                      flex: "1 1 260px",
                      fontFamily: "inherit",
                      fontSize: "14.5px",
                      padding: "10px 14px",
                      border: "1px solid #C8C6C4",
                      borderRadius: "4px",
                    }}
                  />
                  <button
                    onClick={enviarSugerencia}
                    className="hv4"
                    style={{
                      background: "#0078D4",
                      color: "#fff",
                      border: "none",
                      fontFamily: "inherit",
                      fontSize: "14.5px",
                      fontWeight: 600,
                      padding: "10px 20px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Enviar sugerencia
                  </button>
                </div>
              </div>
            </div>
          </main>
        ) : null}

        {/* DETALLE */}
        {vista === "detalle" ? (
          <PildoraDetail
            raw={raw}
            grupoNombre={grupoSel.nombre}
            paginaNombre={
              grupoSel.pagina === "agentes"
                ? "Agentes"
                : grupoSel.pagina === "cowork"
                  ? "Cowork"
                  : "Fundamentos"
            }
            numero={ordinal(raw.id)}
            selDone={selDone}
            finDeVideo={finVideo === raw.id}
            hayPrev={hayPrev}
            hayNext={hayNext}
            copiadoKey={copiadoKey}
            playbackRate={playbackRate}
            archivos={plan.archivos[raw.id] || []}
            videoEl={videoEl}
            onVolver={this.volver}
            onPrev={() => hayPrev && this.abrir(pildoras[rawIdx - 1].id)}
            onNext={() => hayNext && this.abrir(pildoras[rawIdx + 1].id)}
            onToggleCompletar={() => this.marcarCompletada(raw, false)}
            onCompletarYSiguiente={() => {
              this.marcarCompletada(raw, true);
              if (hayNext) this.abrir(pildoras[rawIdx + 1].id);
            }}
            onCerrarFinVideo={() => this.setState({ finVideo: null })}
            onCopiarPrompt={(texto, idx) => {
              const key = `${raw.id}-${idx}`;
              navigator.clipboard.writeText(texto).catch(() => {});
              track("prompt_copied", {
                pildora_id: raw.id,
                pildora_titulo: raw.titulo,
                prompt_index: idx,
              });
              this.setState({ copiadoKey: key });
              clearTimeout(this._copyT);
              this._copyT = setTimeout(
                () => this.setState({ copiadoKey: null }),
                1800,
              );
            }}
            onChangeSpeed={(rate) => {
              this.setState({ playbackRate: rate });
              if (this.videoEl) this.videoEl.playbackRate = rate;
              track("video_speed_changed", {
                pildora_id: raw.id,
                velocidad: rate,
              });
            }}
            onCompartirEnlace={copiarEnlacePildora}
            onNotify={(msg) => this.showToast(msg)}
          />
        ) : null}

        {/* CERTIFICADO */}
        {vista === "certificado" ? (
          <CertificadoView
            totalPildoras={totalPildoras}
            nombreCert={nombreCert}
            fechaHoy={fechaHoy}
            onSetNombre={(e) => {
              this.setState({ nombreCert: e.target.value });
              try {
                localStorage.setItem("m365plan-nombre", e.target.value);
              } catch {}
            }}
            onVolver={() => this.nav("fundamentos")}
            onImprimir={() => {
              track("certificate_printed");
              window.print();
            }}
            onLinkedIn={compartirLinkedIn}
          />
        ) : null}

        {/* EQUIPO */}
        {vista === "equipo" ? <EquipoView /> : null}

        {/* MODAL CELEBRACIÓN */}
        {nDone === totalPildoras &&
        !celebracionCerrada &&
        vista !== "certificado" ? (
          <CelebracionModal
            totalPildoras={totalPildoras}
            onCerrar={this.cerrarCeleb}
            onCertificado={() => {
              this.cerrarCeleb();
              this.nav("certificado");
            }}
            onLinkedIn={compartirLinkedIn}
          />
        ) : null}

        {/* TOAST */}
        {toast ? (
          <div
            className="no-print"
            style={{
              position: "fixed",
              bottom: "24px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 300,
              background: "#201F1E",
              color: "#fff",
              fontSize: "14px",
              fontWeight: 600,
              padding: "12px 20px",
              borderRadius: "6px",
              boxShadow: "0 8px 24px rgba(0,0,0,.25)",
              maxWidth: "90vw",
              textAlign: "center",
            }}
          >
            {toast}
          </div>
        ) : null}

        {/* FOOTER */}
        <footer
          className="no-print"
          style={{
            background: "#fff",
            borderTop: "1px solid #EDEBE9",
            marginTop: "auto",
          }}
        >
          <div
            className="footer-inner"
            style={{
              maxWidth: "1400px",
              margin: "0 auto",
              padding: "20px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              fontSize: "12.5px",
              color: "#605E5C",
            }}
          >
            <span>Plan Formativo de Copilot</span>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <span
                onClick={() => this.nav("certificado")}
                className="hv7"
                style={{ cursor: "pointer" }}
              >
                Certificado
              </span>
              <span
                onClick={() => this.nav("equipo")}
                className="hv7"
                style={{ cursor: "pointer" }}
              >
                El equipo
              </span>
            </div>
          </div>
        </footer>
      </div>
    );
  }
}
