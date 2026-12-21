# helger.dev: portafolio personal

Portafolio de **Helger Santiago**, Software Developer y estudiante de Ingeniería de Software
(Cúcuta, Colombia). Es un sitio de una sola página, 100 % estático, sin backend ni base de datos.

**En línea:** [helger-dev.vercel.app](https://helger-dev.vercel.app)

El diseño es un **"plano de software"**: retícula de dibujo técnico, láminas con cruces de registro,
cotas, rótulos en monoespaciada y animaciones ASCII. La paleta es teal profundo, crema y naranja.

## Stack

- [Astro 7](https://astro.build) (`output: 'static'`) y TypeScript, sin frameworks de UI
- Tailwind CSS v4 con el plugin oficial `@tailwindcss/vite`. No hay `tailwind.config`: los tokens
  están en `@theme`, dentro de `src/styles/global.css`
- Tipografías self-hosted con Fontsource: **Oswald** (titulares), **Inter** (texto) y
  **JetBrains Mono** (rótulos y ASCII)
- `@astrojs/sitemap` para el sitemap
- Animaciones propias con CSS y TypeScript, sin librerías externas
- Iconos SVG inline en `Icon.astro`

## Estructura

```
helger.dev/
├── astro.config.mjs          # salida estática, URL del sitio, sitemap y Tailwind
├── public/
│   ├── favicon.svg
│   ├── og-image.png          # imagen al compartir (1200x630)
│   ├── robots.txt
│   └── projects/             # capturas de proyectos (1280x800)
└── src/
    ├── data/site.ts          # ★ datos, proyectos, stack, servicios, proceso y FAQ
    ├── pages/index.astro     # orden de las secciones, título y descripción SEO
    ├── layouts/BaseLayout.astro  # <head>, metadatos, tema y reveal al hacer scroll
    ├── components/
    │   ├── Header.astro      # navegación y menú móvil
    │   ├── Hero.astro        # #inicio
    │   ├── Projects.astro    # #proyectos (01)
    │   ├── About.astro       # #sobre-mi (02), con la lista de materiales (stack)
    │   ├── Freelance.astro   # #freelance (03): servicios, proceso y FAQ
    │   ├── Contact.astro     # #contacto (04)
    │   ├── Footer.astro      # cajetín del plano
    │   ├── Section.astro     # encabezado común de las secciones 01 a 03
    │   ├── Ascii.astro       # lienzo de una animación ASCII
    │   └── Icon.astro        # iconos SVG
    ├── scripts/ascii.ts      # motor de animaciones ASCII y texto que se decodifica
    └── styles/global.css     # tokens, tema claro y oscuro, y clases del plano
```

## Desarrollo

Requisitos: Node.js 22.12 o superior y npm.

```bash
git clone https://github.com/SePuLvEdA22/helger.dev.git
cd helger.dev
npm install
npm run dev      # http://localhost:4321
```

| Comando           | Qué hace                                   |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Servidor de desarrollo                     |
| `npm run build`   | Genera el sitio estático en `dist/`        |
| `npm run preview` | Sirve `dist/` en local para verificarlo    |
| `npm run check`   | Revisa los tipos de Astro y TypeScript     |

## Personalizar

Casi todo el contenido está en `src/data/site.ts`:

- **`site`**: nombre, rol, introducción, ubicación, disponibilidad y contacto. Si `linkedin` o `cvUrl`
  están vacíos, sus enlaces no se muestran. El CV va en `public/`.
- **`projects`**: el primero de la lista es el destacado. En los demás, `image` es opcional
  (captura de 1280x800 en `public/projects/`); sin ella se muestra una animación ASCII de un teléfono.
  `demoUrl` también es opcional.
- **`stack`**, **`services`**, **`processSteps`** y **`faqs`**: tecnologías, servicios, pasos de trabajo
  y preguntas frecuentes.

Hay contenido que se edita en otros archivos:

- El titular está en `Hero.astro` y la biografía en `About.astro`.
- El diagrama del proyecto destacado (`gymPlan`) describe a BodyFitGym. Si cambias el destacado, cambia
  también el diagrama y su leyenda en `Projects.astro`.
- Si conectas un dominio propio, actualiza la URL en `src/data/site.ts`, `astro.config.mjs` y
  `public/robots.txt`.

### Colores y tema

Los colores se definen en `src/styles/global.css`: los del tema claro en `@theme` y los del oscuro en
`:root[data-theme='dark']`. El sitio sigue la preferencia del sistema hasta que el visitante usa el
botón de tema; su elección se guarda en `localStorage`.

### Animaciones ASCII

Las animaciones disponibles son `stack`, `systemPlan`, `gymPlan`, `radar`, `phone` y `terminal`. Se
usan así:

```astro
<Ascii name="radar" cols={41} rows={21} />
```

`cols` y `rows` deben coincidir con el tamaño de la animación en `src/scripts/ascii.ts`. Para crear una
nueva, agrégala a `registry` en ese archivo y a los nombres permitidos en `Ascii.astro`.

Cada animación se pinta como fotograma estático durante el build y solo se mueve mientras está visible.

## Accesibilidad

- Con `prefers-reduced-motion`, las animaciones ASCII quedan en un fotograma fijo y se desactivan las
  entradas, el reveal y el scroll suave.
- Sin JavaScript, el contenido se ve completo.
- Hay un enlace para saltar al contenido y foco visible al navegar con teclado.

## Ramas y deploy

Los cambios salen en ramas propias hacia `dev`, y `dev` se publica con un pull request a `main`.

El resultado de `npm run build` es estático (`dist/`), sin adaptador ni variables de entorno. Para
desplegarlo en Vercel o Netlify basta con importar el repositorio y usar:

- Comando de build: `npm run build`
- Directorio de salida: `dist`
