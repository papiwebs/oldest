# Papiweb desarrollos informáticos
# The Oldest

Experiencia web inmersiva para descubrir **The Oldest**, en Av. Elcano 3410,
Belgrano, Buenos Aires. La aplicación combina una presentación audiovisual,
un recorrido sobre mapa y contenido multimedia de los puntos de interés.

## Demo

[Visitar la experiencia](https://gitpapiweb.github.io/oldest)

## Tecnologías

- React 19 y TypeScript
- Vite
- Tailwind CSS
- Motion para las transiciones
- Leaflet y React Leaflet para el mapa
- Lucide React para los iconos

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo en el puerto 3000 |
| `npm run build` | Genera la compilación de producción |
| `npm run preview` | Sirve localmente la compilación generada |
| `npm run lint` | Ejecuta la comprobación de ESLint |
| `npm run deploy` | Publica la carpeta `dist` en GitHub Pages |

## Estructura principal

- `src/App.tsx`: coordina la pantalla de inicio, el mapa y el vídeo.
- `src/components/LandingView.tsx`: presentación audiovisual inicial.
- `src/components/MapView.tsx`: recorrido interactivo y puntos de interés.
- `src/components/VideoOverlay.tsx`: reproducción del contenido multimedia.
- `public/robots.txt`: instrucciones para los motores de búsqueda.
- `assets/`: imágenes y vídeos utilizados por la experiencia.

## Indexación

El archivo `public/robots.txt` permite a los motores de búsqueda rastrear la
experiencia pública e incluye la ubicación del sitemap. Si cambia el dominio,
actualiza allí la directiva `Sitemap` antes de publicar.

## Autoría

Desarrollado por **Papiweb desarrollos informáticos**.

