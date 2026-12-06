import { track, trackBeacon } from "./analytics";

export type VideoMeta = {
  pildora_id: number;
  pildora_titulo: string;
  grupo: string;
  nivel: string;
};

const MILESTONES = [10, 25, 50, 75, 90];
// Saltos mayores (en segundos) entre dos timeupdate seguidos se consideran un seek, no reproducción
const MAX_STEP = 2;

/**
 * Mide el consumo real de un vídeo: inicio, hitos de progreso, finalización
 * y un resumen (segundos vistos, % visto, punto más lejano) al cerrar o cambiar de vídeo.
 */
export class VideoTracker {
  private started = false;
  private lastTime = 0;
  private furthest = 0;
  private watched = new Set<number>();
  private fired = new Set<number>();
  private completed = false;
  private dirty = false;

  constructor(private meta: VideoMeta) {}

  private duration(el: HTMLVideoElement) {
    return Number.isFinite(el.duration) && el.duration > 0 ? el.duration : 0;
  }

  private pct(t: number, d: number) {
    return d ? Math.min(100, Math.round((t / d) * 100)) : 0;
  }

  private base(el: HTMLVideoElement) {
    const d = this.duration(el);
    return {
      ...this.meta,
      video_duration_s: Math.round(d),
      current_time_s: Math.round(el.currentTime),
      current_percent: this.pct(el.currentTime, d),
    };
  }

  private reset() {
    this.started = false;
    this.completed = false;
    this.dirty = false;
    this.furthest = 0;
    this.watched.clear();
    this.fired.clear();
  }

  onPlay(el: HTMLVideoElement) {
    if (this.completed) this.reset();
    this.lastTime = el.currentTime;
    if (this.started) return;
    this.started = true;
    this.dirty = true;
    track("video_started", this.base(el));
  }

  onPause(el: HTMLVideoElement) {
    if (!this.started || el.ended) return;
    track("video_paused", this.base(el));
  }

  onSeeked(el: HTMLVideoElement) {
    this.lastTime = el.currentTime;
  }

  onTimeUpdate(el: HTMLVideoElement) {
    if (!this.started || el.paused) return;
    const d = this.duration(el);
    const t = el.currentTime;
    const step = t - this.lastTime;
    if (step > 0 && step <= MAX_STEP) {
      const prevPct = this.pct(this.lastTime, d);
      const curPct = this.pct(t, d);
      for (const m of MILESTONES) {
        if (!this.fired.has(m) && prevPct < m && curPct >= m) {
          this.fired.add(m);
          track("video_progress", { ...this.base(el), milestone_percent: m });
        }
      }
      for (let s = Math.floor(this.lastTime); s < Math.floor(t) + 1; s++)
        this.watched.add(s);
    }
    this.lastTime = t;
    this.dirty = true;
    if (t > this.furthest) this.furthest = t;
  }

  onEnded(el: HTMLVideoElement) {
    if (this.completed) return;
    this.completed = true;
    track("video_completed", { ...this.base(el), ...this.stats(el) });
    this.flush(el);
  }

  private stats(el: HTMLVideoElement) {
    const d = this.duration(el);
    return {
      watched_seconds: this.watched.size,
      watched_percent: d
        ? Math.min(100, Math.round((this.watched.size / d) * 100))
        : 0,
      furthest_percent: this.pct(this.furthest, d),
      completed: this.completed,
    };
  }

  /** Resumen de la visualización; solo se envía si hay actividad nueva desde el último envío. */
  flush(el: HTMLVideoElement | null, beacon = false) {
    if (!this.dirty || !this.started || !el) return;
    this.dirty = false;
    const send = beacon ? trackBeacon : track;
    send("video_watch_summary", { ...this.base(el), ...this.stats(el) });
  }
}
