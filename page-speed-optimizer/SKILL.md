---
name: page-speed-optimizer
description: Analiza cuánto tarda en cargar cada página y dice qué se puede mejorar (imágenes pesadas, archivos grandes, etc.) para que cargue más rápido. Use this skill when auditing performance, improving Core Web Vitals, or reducing bounce rates.
---

# Page Speed Optimizer Skill

## Objetivo

Identificar y priorizar oportunidades para reducir el tiempo de carga de las páginas web, mejorando la experiencia del usuario, las métricas de Core Web Vitals, y el SEO, mediante el análisis de recursos (imágenes, scripts, estilos, fuentes) y la implementación de mejores prácticas de performance web.

## Cuándo usar este skill

- Al lanzar un sitio nuevo o después de cambios grandes
- Cuando las métricas muestran problemas (alta tasa de rebote, bajo tiempo en página)
- Para mejorar el SEO (Google usa velocidad como factor de ranking)
- Cuando los usuarios reportan que el sitio "se siente lento"
- Como parte de auditorías periódicas de performance

## Métricas clave

### Core Web Vitals (Google)

Google usa estas métricas para evaluar la experiencia de usuario:

#### 1. LCP (Largest Contentful Paint)

**Qué mide**: Tiempo que tarda en cargarse el elemento de contenido más grande visible (generalmente una imagen hero, título grande, o video).

**Objetivos**:
- 🟢 **Bueno**: < 2.5 segundos
- 🟡 **Necesita mejorar**: 2.5 - 4.0 segundos
- 🔴 **Pobre**: > 4.0 segundos

**Causas comunes de LCP lento**:
- Imágenes hero sin optimizar (tamaño, formato, lazy loading)
- Servidor lento (TTFB alto)
- CSS/JS que bloquea el renderizado
- Fuentes web que tardan en cargar

#### 2. FID / INP (First Input Delay / Interaction to Next Paint)

**Qué mide**: Tiempo entre el primer input del usuario (click, tap, tecla) y la respuesta visual del navegador.

**Nota**: FID fue reemplazado por INP en 2024, pero ambos miden interactividad.

**Objetivos (INP)**:
- 🟢 **Bueno**: < 200 milisegundos
- 🟡 **Necesita mejorar**: 200 - 500 ms
- 🔴 **Pobre**: > 500 ms

**Causas comunes de INP lento**:
- JavaScript pesado que bloquea el main thread
- Event listeners mal optimizados
- Tareas largas de JavaScript (> 50ms)
- CSS complejo que causa recálculos de layout

#### 3. CLS (Cumulative Layout Shift)

**Qué mide**: Cuánto se mueve el contenido mientras la página carga (cambios inesperados de posición).

**Objetivos**:
- 🟢 **Bueno**: < 0.1
- 🟡 **Necesita mejorar**: 0.1 - 0.25
- 🔴 **Pobre**: > 0.25

**Causas comunes de CLS alto**:
- Imágenes sin dimensiones explícitas (width/height)
- Anuncios o embeds que se inyectan después
- Fuentes web que cambian el layout al cargar (FOUT/FOIT)
- Contenido dinámico que empuja el resto de la página

### Otras métricas importantes

#### TTFB (Time to First Byte)

**Qué mide**: Tiempo desde que el usuario pide la página hasta que recibe el primer byte del servidor.

**Objetivo**: < 600 ms

**Causas de TTFB alto**:
- Servidor lento o sobrecargado
- Base de datos con queries lentas
- Falta de caching
- Distancia geográfica entre usuario y servidor

#### FCP (First Contentful Paint)

**Qué mide**: Tiempo hasta que se renderiza cualquier contenido (texto, imagen, color de fondo).

**Objetivo**: < 1.8 segundos

#### TTI (Time to Interactive)

**Qué mide**: Tiempo hasta que la página está completamente interactiva (puede responder a inputs rápidamente).

**Objetivo**: < 3.8 segundos

## Proceso de auditoría

### Paso 1: Medir performance actual

**Herramientas recomendadas**:

#### Google PageSpeed Insights

- **URL**: pagespeed.web.dev
- **Qué hace**: Analiza performance en móvil y desktop, da puntaje 0-100, sugiere mejoras
- **Ventaja**: Usa datos reales de Chrome UX Report (CrUX)

#### Lighthouse (en Chrome DevTools)

- **Cómo**: F12 → Lighthouse → "Analyze page load"
- **Qué hace**: Similar a PageSpeed Insights, pero en tu máquina local
- **Ventaja**: Puedes testear páginas locales o detrás de login

#### WebPageTest

- **URL**: webpagetest.org
- **Qué hace**: Test desde múltiples ubicaciones, browsers, conexiones
- **Ventaja**: Muy detallado, waterfall chart, video de la carga

#### Chrome DevTools Performance

- **Cómo**: F12 → Performance → Record
- **Qué hace**: Profiling detallado de JavaScript, layout, paint
- **Ventaja**: Identifica cuellos de botella específicos

### Paso 2: Analizar recursos

#### Imágenes

**Problemas comunes**:

❌ **Imágenes más grandes que el contenedor**:
```html
<!-- Malo: Imagen de 2000px en contenedor de 400px -->
<img src="hero-2000px.jpg" alt="Hero">
```

✅ **Imágenes del tamaño correcto**:
```html
<!-- Bueno: Imagen responsive con srcset -->
<img 
  src="hero-400px.jpg" 
  srcset="hero-400px.jpg 400w, hero-800px.jpg 800px, hero-1200px.jpg 1200w"
  sizes="(max-width: 600px) 400px, (max-width: 900px) 800px, 1200px"
  alt="Hero"
>
```

**Checklist de optimización de imágenes**:

- [ ] **Formato correcto**:
  - Fotos: WebP o AVIF (20-30% más pequeños que JPEG)
  - Gráficos con transparencia: PNG o WebP
  - Iconos: SVG (vectorial, infinitamente escalable)

- [ ] **Compresión**:
  - Usar herramientas como Squoosh, ImageOptim, TinyPNG
  - Calidad 80-85% para WebP suele ser suficiente

- [ ] **Lazy loading**:
  ```html
  <img src="imagen.jpg" alt="..." loading="lazy">
  ```
  - Para imágenes below the fold (no visibles inicialmente)

- [ ] **Dimensiones explícitas**:
  ```html
  <!-- Evita CLS -->
  <img src="imagen.jpg" alt="..." width="800" height="600">
  ```

#### JavaScript

**Problemas comunes**:

❌ **Scripts que bloquean el renderizado**:
```html
<!-- Malo: El navegador para de renderizar hasta que descarga y ejecuta esto -->
<script src="app.js"></script>
```

✅ **Scripts diferidos**:
```html
<!-- Bueno: Se descarga en paralelo, se ejecuta después del parseo -->
<script src="app.js" defer></script>

<!-- O para scripts que no son críticos -->
<script src="analytics.js" async></script>
```

**Optimizaciones de JavaScript**:

- [ ] **Code splitting**: Dividir el bundle en chunks más pequeños
  - Cargar solo el JS necesario para la página actual
  - Lazy load de componentes que no se ven inmediatamente

- [ ] **Tree shaking**: Eliminar código no usado
  - Usar bundlers modernos (Webpack, Vite, esbuild)
  - Importar solo lo necesario: `import { function } from 'lib'` en lugar de `import * as lib`

- [ ] **Minificación**: Reducir tamaño eliminando espacios, comentarios, acortando nombres
  - Herramientas: Terser, esbuild, SWC

- [ ] **Deferir scripts no críticos**:
  - Analytics, chat widgets, ads pueden cargar después
  - Usar `requestIdleCallback` o `setTimeout` para scripts de terceros

#### CSS

**Problemas comunes**:

❌ **CSS bloqueante grande**:
```html
<!-- Malo: 200KB de CSS que bloquean el renderizado -->
<link rel="stylesheet" href="styles.css">
```

✅ **CSS crítico inline + resto diferido**:
```html
<!-- Bueno: CSS mínimo para above-the-fold inline -->
<style>
  /* CSS crítico: header, hero, navegación */
  header { ... }
  .hero { ... }
</style>

<!-- Resto del CSS carga después -->
<link rel="preload" href="styles.css" as="style" onload="this.rel='stylesheet'">
```

**Optimizaciones de CSS**:

- [ ] **Minificar CSS**: Eliminar espacios, comentarios, redundancias
- [ ] **Eliminar CSS no usado**: Herramientas como PurgeCSS, UnCSS
- [ ] **Usar CSS moderno**: `clamp()`, `min()`, `max()` para responsive sin media queries excesivos
- [ ] **Evitar selectores complejos**: `.header .nav ul li a span` es más lento que `.nav-link`

#### Fuentes web

**Problemas comunes**:

❌ **Fuentes que causan FOUT/FOIT**:
```css
/* Malo: El texto es invisible hasta que carga la fuente */
@font-face {
  font-family: 'CustomFont';
  src: url('font.woff2') format('woff2');
}
```

✅ **Fuentes con fallback y display swap**:
```css
/* Bueno: Muestra fallback inmediatamente, swap cuando carga */
@font-face {
  font-family: 'CustomFont';
  src: url('font.woff2') format('woff2');
  font-display: swap;
}

body {
  font-family: 'CustomFont', Arial, sans-serif;
}
```

**Optimizaciones de fuentes**:

- [ ] **Usar font-display: swap**: Evita texto invisible
- [ ] **Preload de fuentes críticas**:
  ```html
  <link rel="preload" href="font.woff2" as="font" type="font/woff2" crossorigin>
  ```
- [ ] **Subsetting**: Incluir solo los caracteres que usas (ej: solo latín, no cirílico)
- [ ] **Variable fonts**: Un archivo para múltiples pesos (light, regular, bold)

### Paso 3: Optimizar servidor y red

#### Caching

**Headers de cache recomendados**:
Imágenes, CSS, JS estáticos (1 año)
Cache-Control: public, max-age=31536000, immutable

HTML (poco tiempo, para actualizaciones)
Cache-Control: public, max-age=3600

API responses (varía según endpoint)
Cache-Control: private, max-age=0, must-revalidate

text

**Implementación**:

- **Apache** (.htaccess):
  ```apache
  <IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType image/webp "access plus 1 year"
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
  </IfModule>
  ```

- **Nginx**:
  ```nginx
  location ~* \.(webp|png|jpg|jpeg|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }
  ```

#### Compresión

**Gzip o Brotli**:

- **Gzip**: Ampliamente soportado, reduce ~70%
- **Brotli**: Mejor compresión (~15-20% más que Gzip), soporte moderno

**Configuración Nginx**:
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
gzip_min_length 1000;

# O Brotli (si está disponible)
brotli on;
brotli_types text/plain text/css application/json application/javascript;
```

#### CDN (Content Delivery Network)

**Cuándo usar**:
- Audiencia global (usuarios en múltiples continentes)
- Muchos recursos estáticos (imágenes, CSS, JS)
- Picos de tráfico que pueden saturar el servidor

**Beneficios**:
- Menor latencia (servidores más cerca del usuario)
- Descarga el servidor de origen
- Optimizaciones automáticas (compresión, cache, HTTP/2)

**Opciones**:
- Cloudflare (gratis para sitios pequeños)
- AWS CloudFront
- Fastly
- BunnyCDN

### Paso 4: Optimizaciones específicas por framework

#### React

- **Code splitting con React.lazy**:
  ```jsx
  const LazyComponent = React.lazy(() => import('./Component'));
  
  function App() {
    return (
      <Suspense fallback={<Loading />}>
        <LazyComponent />
      </Suspense>
    );
  }
  ```

- **Next.js**:
  - Usar `next/image` para imágenes optimizadas automáticamente
  - `getStaticProps` / `getStaticPaths` para páginas estáticas
  - `next/script` con `strategy="lazyOnload"` para scripts no críticos

#### Vue

- **Lazy loading de rutas**:
  ```js
  const routes = [
    {
      path: '/about',
      component: () => import('./views/About.vue')
    }
  ];
  ```

- **Nuxt.js**:
  - Usar `<NuxtImg>` para imágenes optimizadas
  - `nuxt generate` para static site generation

#### WordPress

- **Plugins recomendados**:
  - WP Rocket (caching, lazy load, minificación)
  - Imagify o ShortPixel (optimización de imágenes)
  - Perfmatters (optimizaciones avanzadas)
  - W3 Total Cache (gratuito, configuración manual)

- **Optimizaciones manuales**:
  - Desactivar plugins no usados
  - Usar tema ligero (GeneratePress, Astra)
  - Limitar posts en homepage (10-15 máximo)
  - Usar external hosting para videos (YouTube, Vimeo)

## Reportar hallazgos

Para cada issue encontrado:

```markdown
## Problema: Imágenes hero sin optimizar

**Ubicación**: Página de inicio, sección Hero
**Métrica afectada**: LCP (actual: 4.2s, objetivo: <2.5s)
**Severidad**: Alto

**Análisis**:
- Imagen actual: hero-banner.jpg (2.4 MB, 2400×1200px)
- Se muestra en contenedor de máximo 1200px de ancho
- Formato: JPEG (podría ser WebP)
- No hay lazy loading (aunque es above-the-fold, así que está bien)

**Recomendación**:
1. Convertir a WebP con calidad 85%
2. Crear versiones responsive: 400px, 800px, 1200px
3. Implementar srcset para servir el tamaño correcto según dispositivo

**Código sugerido**:
```html
<img 
  src="hero-400.webp" 
  srcset="hero-400.webp 400w, hero-800.webp 800w, hero-1200.webp 1200w"
  sizes="(max-width: 600px) 400px, (max-width: 900px) 800px, 1200px"
  alt="Descripción"
  width="1200"
  height="600"
>
```

**Impacto esperado**:
- Reducción de tamaño: de 2.4 MB a ~180 KB (93% menos)
- LCP estimado: de 4.2s a ~2.1s
- Ahorro de datos para usuarios móviles: significativo

**Herramientas**:
- Squoosh.app (conversión manual)
- next/image (si usas Next.js, automático)
- Imagen shortpixel API (automatizado)
```

## Priorización de mejoras

Ordena por **impacto en métricas vs esfuerzo de implementación**:

| Mejora | Impacto | Esfuerzo | Prioridad |
|--------|---------|----------|-----------|
| Optimizar imágenes grandes | Alto | Bajo | 1 |
| Habilitar caching | Alto | Bajo | 1 |
| Minificar CSS/JS | Medio | Bajo | 2 |
| Deferir scripts no críticos | Medio | Medio | 2 |
| Code splitting | Alto | Alto | 3 |
| Migrar a CDN | Medio | Medio | 3 |
| Optimizar fuentes web | Bajo | Bajo | 4 |

## Herramientas recomendadas

- **Medición**: PageSpeed Insights, Lighthouse, WebPageTest, Chrome DevTools
- **Imágenes**: Squoosh, ImageOptim, TinyPNG, Squoosh.app
- **Bundles**: Webpack Bundle Analyzer, Vite visualizer
- **Caching**: GTmetrix (verifica headers), RedBot.org
- **Monitoreo continuo**: SpeedCurve, Calibre, New Relic

## Restricciones

- No optimices a costa de la experiencia: una imagen muy comprimida que se ve mal no sirve
- Considera el trade-off: a veces 100ms más rápido no justifica horas de trabajo
- Mide antes y después: no asumas que una optimización funcionó, verifica con datos
- La performance es un feature, no un "nice to have": usuarios abandonan sitios lentos
