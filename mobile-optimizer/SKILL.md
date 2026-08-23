---
name: mobile-optimizer
description: Revisa cómo se ve y funciona la web en el teléfono: que nada se rompa, botones tocables, texto legible. Use this skill when auditing mobile responsiveness, improving mobile UX, or preparing for mobile-first launch.
---

# Mobile Optimizer Skill

## Objetivo

Garantizar que el sitio web ofrezca una experiencia excelente en dispositivos móviles (smartphones), asegurando que todo el contenido sea legible, los elementos interactivos sean fácilmente operables con los dedos, y la navegación sea intuitiva en pantallas pequeñas.

## Cuándo usar este skill

- Al lanzar un sitio o rediseño
- Para auditorías de responsive design
- Cuando las métricas muestran alta tasa de rebote en móvil
- Al notar que el tráfico móvil es significativo (>40%)
- Antes de campañas que generarán tráfico desde redes sociales (mayormente móvil)

## Criterios de revisión

### 1. Viewport y meta tags

#### Configuración esencial

```html
<!-- Obligatorio en el <head> -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

**Verifica**:
- El viewport está configurado correctamente
- No hay `user-scalable=no` que impida zoom (a menos que sea por accesibilidad específica)
- El `initial-scale` es 1.0 (no zoom in/out por defecto)

### 2. Layout responsive

#### Breakpoints comunes

Revisa el diseño en estos anchos de pantalla:

- **320px**: iPhone SE, Android pequeños
- **375px**: iPhone 12/13 mini
- **390px**: iPhone 12/13/14 Pro
- **414px**: iPhone 14 Pro Max, Android grandes
- **768px**: Tablets en vertical (cambio a desktop)

**Qué verificar en cada breakpoint**:

- **Contenedores**: No se desbordan horizontalmente (no scroll horizontal indeseado)
- **Imágenes**: Escalan proporcionalmente, no se pixelan ni se recortan mal
- **Grids**: Se reorganizan (de 3 columnas a 2 o 1 en móvil)
- **Padding/margin**: Ajustados para no desperdiciar espacio en pantallas pequeñas

#### Problemas comunes

```css
/* Malo: Ancho fijo que causa scroll horizontal */
.container {
  width: 1200px;
}

/* Bueno: Ancho fluido con máximo */
.container {
  width: 100%;
  max-width: 1200px;
  padding: 0 16px; /* Espacio a los lados en móvil */
}

/* Malo: Imagen sin responsive */
img {
  width: 800px;
}

/* Bueno: Imagen responsive */
img {
  max-width: 100%;
  height: auto;
}
```

### 3. Tipografía legible

#### Tamaños mínimos

- **Texto base**: 16px (1rem) como mínimo
- **Texto secundario**: No menor a 14px
- **Títulos**: Escalan proporcionalmente, pero no exageradamente grandes

```css
/* Malo: Texto muy pequeño en móvil */
body {
  font-size: 12px;
}

/* Bueno: Texto base legible */
body {
  font-size: 16px;
  /* O mejor, usar clamp para escalar */
  font-size: clamp(16px, 4vw, 18px);
}

/* Títulos que escalan */
h1 {
  font-size: clamp(24px, 6vw, 48px);
}
```

#### Line-height y spacing

- **Line-height**: 1.5 para cuerpo de texto (más espacio vertical mejora legibilidad)
- **Letter-spacing**: No demasiado ajustado (mínimo 0 para texto base)
- **Párrafos**: Máximo 4-5 líneas en móvil, más espacio entre párrafos

### 4. Elementos táctiles (touch targets)

#### Tamaño mínimo

- **Botones y enlaces**: Mínimo 44x44 pixels (recomendación Apple/Google)
- **Inputs de formulario**: Altura mínima 44px
- **Espacio entre elementos**: Mínimo 8px para evitar toques accidentales

```css
/* Malo: Botón muy pequeño */
.btn {
  padding: 4px 8px;
  font-size: 12px;
}

/* Bueno: Botón fácil de tocar */
.btn {
  padding: 12px 24px;
  font-size: 16px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Enlaces en texto: suficiente padding */
a {
  padding: 4px 0; /* Espacio vertical para tocar */
}
```

#### Feedback visual

- **Estados**: Hover, active, focus deben ser visibles
- **En móvil**: El "hover" no existe, usa active/pressed states
- **Botones**: Deben parecer tocables (sombra, borde, cambio de color al tocar)

### 5. Navegación móvil

#### Menú hamburguesa

**Requisitos**:
- Icono claro y reconocible (tres líneas o "menú" escrito)
- Área de toque grande (mínimo 44x44px)
- Menú desplegable fácil de cerrar (botón X grande o tap outside)
- Los items del menú deben ser fáciles de tocar (no muy juntos)

```html
<!-- Estructura recomendada -->
<button class="menu-toggle" aria-label="Abrir menú" aria-expanded="false">
  <span class="hamburger-icon"></span>
</button>

<nav class="mobile-menu" hidden>
  <button class="menu-close" aria-label="Cerrar menú">×</button>
  <ul>
    <li><a href="/">Inicio</a></li>
    <li><a href="/productos">Productos</a></li>
    <!-- ... -->
  </ul>
</nav>
```

#### Navegación fija (sticky/fixed)

- **Header fijo**: No debe ocupar más del 15-20% de la pantalla
- **Botones de acción**: Si son importantes, considerar sticky bottom bar
- **Zona del pulgar**: Elementos importantes en la mitad inferior de la pantalla

### 6. Formularios en móvil

#### Inputs optimizados

```html
<!-- Tipo correcto para mostrar teclado adecuado -->
<input type="email" placeholder="tu@email.com">
<input type="tel" placeholder="+54 11 1234 5678">
<input type="number" inputmode="numeric" pattern="[0-9]*">

<!-- Autocomplete para agilizar -->
<input type="text" autocomplete="name" placeholder="Nombre completo">
<input type="email" autocomplete="email">
```

#### Labels y placeholders

- **Labels siempre visibles**: No confiar solo en placeholders (desaparecen al escribir)
- **Labels arriba del input**: Mejor que a la izquierda en móvil
- **Espacio suficiente**: Entre label e input, y entre inputs

```css
/* Layout recomendado para móvil */
.form-group {
  margin-bottom: 16px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: 500;
}

input, select, textarea {
  width: 100%;
  padding: 12px;
  font-size: 16px; /* Evita zoom automático en iOS */
  min-height: 44px;
}
```

### 7. Performance en móvil

#### Consideraciones específicas

- **Redes móviles**: Más lentas e inestables que WiFi
- **Datos limitados**: Usuarios pueden tener planes con límite
- **Procesadores**: Menos potencia que desktop

**Optimizaciones**:
- Imágenes en tamaños apropiados (no cargar 2000px en pantalla de 400px)
- Lazy loading para imágenes below the fold
- Minimizar JavaScript y CSS
- Usar `srcset` para imágenes responsive

```html
<!-- Imagen responsive con srcset -->
<img 
  src="imagen-400.jpg" 
  srcset="imagen-400.jpg 400w, imagen-800.jpg 800w, imagen-1200.jpg 1200w"
  sizes="(max-width: 600px) 400px, (max-width: 900px) 800px, 1200px"
  alt="Descripción"
  loading="lazy"
>
```

### 8. Problemas específicos de móvil

#### Verificar y corregir

- **Pop-ups invasivos**: Intersticiales que cubren todo el contenido (penalizados por Google)
- **Horizontal scroll**: Causado por elementos más anchos que el viewport
- **Texto que requiere zoom**: Si el usuario necesita hacer pinch-to-zoom para leer, el tamaño es insuficiente
- **Elementos superpuestos**: Por fixed/sticky positioning mal calculado
- **Tap en el vacío**: Enlaces o botones donde el área clickable es menor que el elemento visual

#### Test de scroll horizontal

```javascript
// Detectar scroll horizontal indeseado
if (document.documentElement.scrollWidth > window.innerWidth) {
  console.warn('Hay scroll horizontal en la página');
  // Buscar el elemento causante
  document.querySelectorAll('*').forEach(el => {
    if (el.getBoundingClientRect().right > window.innerWidth) {
      console.warn('Elemento causante:', el);
    }
  });
}
```

## Proceso de auditoría

### Paso 1: Testing en dispositivos reales

- **Físicos**: iPhone (iOS), Android (Samsung, Pixel, etc.)
- **Emuladores**: Chrome DevTools Device Mode, Safari Responsive Design Mode
- **Herramientas online**: BrowserStack, Responsively

### Paso 2: Checklist de verificación

Para cada página tipo (Home, Producto, Checkout, Contacto, Blog):

- [ ] No hay scroll horizontal
- [ ] Todo el texto es legible sin zoom
- [ ] Botones y enlaces son fáciles de tocar (mínimo 44x44px)
- [ ] El menú de navegación funciona bien
- [ ] Los formularios son usables (inputs grandes, teclado correcto)
- [ ] Las imágenes se ven bien y cargan rápido
- [ ] No hay pop-ups invasivos
- [ ] El contenido prioritario está above the fold

### Paso 3: Reportar hallazgos

```markdown
## Problema: Botones de CTA muy pequeños en móvil

**Ubicación**: Página de Producto, botón "Agregar al carrito"
**Dispositivo**: iPhone 13 (390px de ancho)
**Severidad**: Alto
**Medición actual**: 32px de alto × 120px de ancho
**Recomendación**: Aumentar a mínimo 44px de alto
**Código actual**:
```css
.btn-add-to-cart {
  padding: 8px 16px;
  font-size: 14px;
}
```
**Código sugerido**:
```css
.btn-add-to-cart {
  padding: 14px 24px;
  font-size: 16px;
  min-height: 44px;
}
```
**Impacto**: Los usuarios tocan accidentalmente otros elementos o no logran activar el botón, perdiendo conversiones
```

## Herramientas recomendadas

- **Chrome DevTools**: Device Mode, Lighthouse (sección Mobile)
- **Google Mobile-Friendly Test**: search.google.com/test/mobile
- **PageSpeed Insights**: Analiza performance en móvil
- **BrowserStack**: Testing en dispositivos reales remotos
- **Responsively App**: App gratuita para testing responsive

## Restricciones

- No sacrifiques funcionalidad por diseño: el móvil debe tener las mismas capacidades que desktop
- Considera conexiones lentas: optimiza peso de página
- No asumas que todos usan el último iPhone: prueba en dispositivos antiguos y gama baja
- El "mobile-first" no es solo diseño: es priorizar contenido y funcionalidades clave

