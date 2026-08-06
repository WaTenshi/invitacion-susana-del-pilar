# Invitación · Baby Shower de Susana del Pilar

Invitación web estática, responsive y accesible construida con React, Vite, TypeScript, Tailwind CSS, Motion y Lucide React.

## Antes de publicar

Toda la información editable está en [`src/data/invitationData.ts`](src/data/invitationData.ts). Reemplaza los valores entre corchetes:

- `event.date`: fecha y hora ISO con zona horaria, por ejemplo `2026-10-24T16:00:00-03:00`.
- `event.displayDate` y `event.displayTime`.
- `location.city` y `location.googleMapsUrl`.
Mientras estos valores estén pendientes, la invitación los muestra claramente y mantiene deshabilitados los botones que dependen de ellos.

## Fotos, galería y música

- Imagen de bienvenida: guarda una imagen WebP/AVIF en `public/images` y configura `media.welcomeImage`.
- Galería: guarda imágenes en `public/images/gallery` y agrega cada entrada a `gallery`, incluyendo un texto alternativo descriptivo.
- Música: agrega `public/audio/background-music.mp3`. Es opcional; solo comienza después de pulsar “Abrir invitación”.

Ejemplo de galería:

```ts
gallery: [
  {
    src: publicPath('images/gallery/ecografia.webp'),
    alt: 'Ecografía de Susana del Pilar durante el segundo trimestre',
    caption: 'Nuestra pequeña estrella',
  },
],
```

## Desarrollo

```bash
npm install
npm run dev
```

## Verificación y producción

```bash
npm run lint
npm run build
npm run preview
```

El resultado queda en `dist/`. El proyecto usa rutas relativas y puede desplegarse como sitio estático en Vercel, Netlify, Cloudflare Pages o GitHub Pages.

## Vista previa para WhatsApp

La imagen Open Graph está en `public/images/social-preview.webp`. Cuando conozcas el dominio definitivo, es recomendable cambiar `og:image` en `index.html` por la URL pública absoluta para máxima compatibilidad con los lectores de enlaces.

## Accesibilidad

La página incluye foco visible, controles táctiles amplios, acordeón semántico, navegación de galería con teclado, cierre con Escape y reducción de animaciones mediante `prefers-reduced-motion`.

## Arte generado

Los activos WebP fueron creados con el generador integrado a partir de una dirección artística original de acuarela: fondos estáticos vertical y panorámico, capas ilustradas originales para la animación y tarjeta social horizontal. Los textos de la interfaz permanecen en HTML para conservar legibilidad y edición sencilla.
