---
name: accessibility-checker
description: Revisa que la web sea usable por todos: contraste de colores, textos alternativos, tamaños legibles, navegación por teclado. Use this skill when auditing for WCAG compliance, improving inclusivity, or preparing for accessibility certification.
---

# Accessibility Checker Skill

## Objetivo

Garantizar que el sitio web sea accesible para todas las personas, incluyendo aquellas con discapacidades visuales, auditivas, motoras o cognitivas, cumpliendo con los estándares WCAG 2.1 nivel AA como mínimo.

## Cuándo usar este skill

- Al realizar auditorías de accesibilidad
- Antes de lanzar un sitio o actualización importante
- Para cumplir con requisitos legales (ADA, Section 508, EN 301 549)
- Al recibir feedback de usuarios con discapacidades
- Como parte del proceso de QA regular

## Criterios de revisión (WCAG 2.1 AA)

### 1. Perceptible

#### Contraste de colores
- **Texto normal**: Ratio mínimo 4.5:1 contra el fondo
- **Texto grande (18px+ o 14px+ bold)**: Ratio mínimo 3:1
- **Elementos de UI (botones, inputs, iconos)**: Ratio mínimo 3:1
- **No uses solo color para transmitir información**: Añade iconos, texto o patrones

**Cómo verificar**:
- Usa herramientas como WebAIM Contrast Checker
- Revisa estados hover, focus, disabled
- Considera daltonismo (no solo contraste de luminosidad)

#### Texto alternativo en imágenes
- **Imágenes informativas**: Alt descriptivo que transmite el propósito
- **Imágenes decorativas**: Alt vacío (alt="") o role="presentation"
- **Imágenes con texto**: El alt debe incluir el texto completo
- **Gráficos complejos**: Alt breve + descripción larga en página o enlace
- **Imágenes funcionales (botones)**: Alt describe la acción, no la imagen

**Ejemplos correctos**:
```html
<!-- Correcto -->
<img src="chart.png" alt="Gráfico de ventas: crecimiento del 25% en Q1 2024">

<!-- Decorativa -->
<img src="divider.png" alt="" role="presentation">

<!-- Botón con imagen -->
<button><img src="search.svg" alt="Buscar"></button>
```

#### Videos y multimedia
- **Subtítulos (captions)**: Para todo el audio en videos
- **Audiodescripción**: Para contenido visual importante sin diálogo
- **Transcripciones**: Para podcasts o audio-only content
- **Controles accesibles**: Play, pause, volumen operables por teclado

### 2. Operable

#### Navegación por teclado
- **Todos los elementos interactivos**: Accesibles con Tab/Shift+Tab
- **Orden lógico**: El foco sigue el orden visual y semántico
- **Focus visible**: Indicador claro de qué elemento tiene foco (no remover outline sin reemplazo)
- **No keyboard traps**: Se puede entrar y salir de cualquier componente

**Verifica**:
```html
<!-- Enlaces y botones -->
<a href="#">, <button>, <input>

<!-- Elementos custom deben tener tabindex y handlers -->
<div tabindex="0" role="button" onkeydown="...">

<!-- Skip links para navegación repetitiva -->
<a href="#main-content" class="skip-link">Saltar al contenido principal</a>
```

#### Títulos y estructura
- **Jerarquía lógica**: H1 → H2 → H3 sin saltar niveles
- **Un H1 por página**: Describe el contenido principal
- **Títulos descriptivos**: No usar "Sección 1" o genéricos
- **Landmarks ARIA**: header, nav, main, footer, aside

#### Tiempo suficiente
- **No hay límites de tiempo estrictos**: O permite extender
- **Carousels/sliders**: Pausa, control manual, no auto-rotación rápida
- **Sesiones**: Advertencia antes de expirar, opción de extender

### 3. Comprensible

#### Tamaños de fuente legibles
- **Texto base mínimo**: 16px (1rem)
- **Texto secundario**: No menor a 14px
- **Line-height**: 1.5 para cuerpo de texto
- **Zoom**: El sitio funciona a 200% de zoom sin pérdida de contenido

#### Formularios accesibles
- **Labels asociados**: Cada input tiene label explícito
```html
<!-- Correcto -->
<label for="email">Correo electrónico</label>
<input type="email" id="email" name="email">

<!-- Placeholder NO es label -->
<input placeholder="Correo"> <!-- Incorrecto como único label -->
```

- **Instrucciones claras**: Qué formato se espera, ejemplos
- **Mensajes de error**: Descriptivos, asociados al campo, en texto (no solo color)
- **Agrupación lógica**: Fieldset + legend para grupos relacionados

#### Lenguaje claro
- **Idioma declarado**: `<html lang="es">`
- **Lenguaje sencillo**: Evita jerga innecesaria
- **Instrucciones paso a paso**: Para procesos complejos
- **Glosario**: Para términos técnicos inevitables

### 4. Robusto

#### HTML semántico
- **Elementos correctos**: button para botones, nav para navegación, etc.
- **No usar divs para todo**: Usar elementos nativos cuando existan
- **ARIA solo cuando sea necesario**: Elementos nativos > ARIA custom

#### Compatibilidad con assistive tech
- **Screen readers**: Prueba con NVDA, VoiceOver, JAWS
- **Lectores de pantalla**: El orden de lectura es lógico
- **Navegación por headings**: Los títulos permiten saltar entre secciones

## Proceso de auditoría

### Paso 1: Revisión automatizada

Usa herramientas como:
- **axe DevTools**: Extensión de browser
- **WAVE**: wave.webaim.org
- **Lighthouse**: Sección Accessibility
- **HTML CodeSniffer**: Para revisión de código

**Nota**: Estas herramientas detectan ~30-40% de los problemas. La revisión manual es esencial.

### Paso 2: Revisión manual

1. **Navega solo con teclado**: Tab, Enter, Space, flechas
2. **Activa un screen reader**: Escucha cómo se experiencia el sitio
3. **Haz zoom al 200%**: Verifica que nada se rompa o se oculte
4. **Desactiva CSS**: ¿El orden de lectura sigue siendo lógico?
5. **Verifica cada página tipo**: Home, producto, checkout, contacto, blog

### Paso 3: Reportar hallazgos

Para cada issue encontrado:

```markdown
## Problema: Contraste insuficiente en botones CTA

**Ubicación**: Página de inicio, sección Hero, botón "Comenzar ahora"
**WCAG**: 1.4.3 Contraste (Level AA)
**Severidad**: Alto
**Descripción**: El texto blanco (#FFFFFF) sobre fondo azul claro (#5BA3D6) tiene ratio 2.8:1, por debajo del mínimo 4.5:1
**Impacto**: Personas con visión reducida o en condiciones de poca luz no pueden leer el texto
**Recomendación**: 
- Opción A: Oscurecer el fondo a #3A7CA5 (ratio 4.6:1)
- Opción B: Usar texto negro #000000 sobre el fondo actual (ratio 8.2:1)
**Código actual**:
```css
.cta-button {
  background-color: #5BA3D6;
  color: #FFFFFF;
}
```
```

## Herramientas recomendadas

- **Contraste**: WebAIM Contrast Checker, Tanaguru Contrast-Finder
- **Screen readers**: NVDA (Windows, gratis), VoiceOver (Mac, incluido)
- **Simuladores**: NoCoffee (Chrome), Stark (Figma/Sketch)
- **Validadores**: axe, WAVE, Lighthouse
- **Color blindness**: Color Oracle, Coblis

## Restricciones

- No asumas que pasar validadores automatizados significa accesibilidad completa
- Considera discapacidades cognitivas (TDAH, dislexia) además de físicas
- La accesibilidad beneficia a todos, no es solo para "personas con discapacidad"
- Cumplir WCAG AA es el mínimo, aspira a AAA donde sea razonable

