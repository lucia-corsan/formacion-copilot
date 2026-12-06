# Plan Formativo de M365 Copilot

Web de formación con **13 píldoras prácticas** para ayudar a clientes de Microsoft que empiezan a usar su licencia de Microsoft 365 Copilot. El enlace a dicha página es: [Plan de Formación M365 Copilot](https://lucia-corsan.github.io/formacion-copilot/)


## Contenido

- **Primeros pasos** — interfaz + seguridad, puntos de acceso
- **Trabaja con M365 Copilot Chat** — archivos, creación de contenido, prompts
- **Personaliza y crea** — memorias e instrucciones, Modo Create, Pages y Loop
- **M365 Copilot en las aplicaciones** — Word, Excel, Outlook, PowerPoint y Teams

Cada píldora incluye vídeo (con control de velocidad y soporte de subtítulos `.vtt`), resumen en 20 segundos sin audio, objetivos, prompts copiables con acceso directo a M365 Copilot, reto práctico de 2 minutos, archivos descargables de ejemplo, micro-quiz de comprobación, recursos oficiales verificados y valoración en 1 clic. El progreso se guarda en el navegador (`localStorage`) y se puede exportar con un enlace portable (`?progreso=...`), sin servidor ni login.

## Rutas compartibles

- `/` — portada con filtros rápidos, buscador y mosaico de progreso
- `/pildora/01/` … `/pildora/13/` — enlace directo a cada píldora (con OpenGraph propio para Teams/LinkedIn)
- `/chuleta/` — chuleta imprimible con todos los prompts
- `/certificado/` — certificado imprimible / compartible en LinkedIn
- `/equipo/`, `/agentes/`, `/cowork/` — equipo y próximos bloques

## Estructura del repo

Proyecto [Astro](https://astro.build) con islas React.

- `src/pages/` — rutas estáticas de Astro (`index.astro`, `pildora/[id].astro`, `chuleta.astro`, `certificado.astro`, `equipo.astro`, `agentes.astro`, `cowork.astro`).
- `src/components/App.tsx`, `PildoraDetail.tsx`, `SecondaryViews.tsx`, `icons.ts` — aplicación y vistas.
- `src/data/plan.ts` — píldoras, grupos, filtros, resúmenes, retos, quizzes, prompts, recursos y archivos de práctica.
- `src/lib/analytics.ts` — inicialización de PostHog (región EU) y helpers.
- `src/lib/videoTracking.ts` — medición de visualización de vídeo.
- `src/styles/global.css` — estilos globales, animaciones y diseño responsive.
- `public/img/` — logo, imágenes y portada OpenGraph (`og-cover.png`).
- `public/archivos/` — archivos de práctica (`.docx`, `.xlsx`, `.pptx`) listos para descargar.

Los vídeos **no** están en este repo: se sirven desde Azure Blob Storage (`https://plancopilot.blob.core.windows.net/videos/pildora-NN.mp4`).

## Desarrollo

Requiere Node 22+. Comandos: `npm install`, `npm run dev` (http://localhost:4321/formacion-copilot/) y `npm run build`.

## Analítica (PostHog, EU)

Variables opcionales (ver `.env.example`): `PUBLIC_POSTHOG_KEY` y `PUBLIC_POSTHOG_HOST`. En GitHub Actions se leen de *Settings → Secrets and variables → Actions → Variables*. La clave `phc_` es pública por diseño.

Eventos:

- **Vídeo:** `video_started`, `video_progress` (`milestone_percent` 10/25/50/75/90), `video_paused`, `video_completed`, `video_speed_changed` y `video_watch_summary` (`watched_seconds`, `watched_percent`, `furthest_percent`, `completed`). Todos incluyen `pildora_id`, `pildora_titulo`, `grupo` y `nivel`.
- **Navegación y búsqueda:** `$pageview`, `pildora_opened`, `section_viewed`, `filter_used`.
- **Aprendizaje y práctica:** `quiz_answered`, `prompt_copied`, `open_copilot_clicked`, `practice_file_downloaded`, `resource_clicked`.
- **Progreso y compartir:** `pildora_completion_toggled`, `course_completed`, `progress_link_copied`, `progress_restored_from_link`, `pildora_link_copied`, `certificate_printed`, `cheatsheet_printed`, `linkedin_share_clicked`.
- **Feedback directo:** `pildora_feedback` (`util: true/false`), `pildora_feedback_comment`, `suggestion_submitted`, `upcoming_interest_clicked`.

## Publicación

GitHub Pages con GitHub Actions (`.github/workflows/deploy.yml`). Configuración única: *Settings → Pages → Source → GitHub Actions*. Cada push a `main` redespliega.

## Añadir o cambiar vídeos o subtítulos

1. Subir el MP4 al contenedor `videos` de Azure Storage con el patrón `pildora-NN.mp4` (p. ej. `pildora-13.mp4` para Teams).
2. Opcional: subir un archivo de subtítulos `.vtt` a `public/subtitulos/` y añadir `subtitulos: "/subtitulos/pildora-NN.vtt"` en `src/data/plan.ts`.
3. Editar la píldora correspondiente en `src/data/plan.ts`.


# Aviso

Contenido creado por empleados de Microsoft con fines formativos. No constituye contenido ni documentación oficial de Microsoft Corporation. Microsoft, Microsoft 365, Copilot y los logotipos asociados son marcas registradas de Microsoft Corporation.
