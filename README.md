# Plan Formativo de M365 Copilot

Web de formación con **12 píldoras de vídeo** para ayudar a clientes de Microsoft que empiezan a usar su licencia de Microsoft 365 Copilot. El enlace a dicha página es: [Plan de Formación M365 Copilot](https://lucia-corsan.github.io/formacion-copilot/)


## Contenido

- **Primeros pasos** — interfaz + seguridad, puntos de acceso
- **Trabaja con M365 Copilot Chat** — archivos, creación de contenido, prompts
- **Personaliza y crea** — memorias e instrucciones, Modo Create, Pages y Loop
- **M365 Copilot en las aplicaciones** — Word, Excel, Outlook y PowerPoint

Cada píldora incluye vídeo, objetivos de aprendizaje, prompts copiables y recursos oficiales. El progreso de cada usuario se guarda en su navegador (localStorage), sin servidor ni login.

## Estructura del repo

- `index.html` — toda la web en un único archivo autocontenido (HTML + estilos + iconos + logo). No requiere build ni dependencias.

Los vídeos **no** están en este repo: se sirven desde Azure Blob Storage (`https://plancopilot.blob.core.windows.net/videos/pildora-NN.mp4`).

## Publicación

Publicado con **GitHub Pages**: *Settings → Pages → Deploy from branch → main*.

Para actualizar la web, basta con reemplazar `index.html` (commit + push o *Upload files* desde github.com). GitHub Pages se redespliega automáticamente en 1–2 minutos.

## Añadir o cambiar vídeos

1. Subir el MP4 al contenedor `videos` de la cuenta de Azure Storage con el patrón de nombre `pildora-NN.mp4`.
2. Verificar la URL en una ventana de incógnito.
3. Regenerar el `index.html` con el vídeo conectado y reemplazarlo en el repo.


# Aviso

Contenido creado por empleados de Microsoft con fines formativos. No constituye contenido ni documentación oficial de Microsoft Corporation. Microsoft, Microsoft 365, Copilot y los logotipos asociados son marcas registradas de Microsoft Corporation.
