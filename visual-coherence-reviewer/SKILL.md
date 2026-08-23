---
name: visual-coherence-reviewer
description: Revisa que toda la web use los mismos colores, tipografías y estilos de forma consistente. Use this skill when auditing design consistency, visual identity, or CSS uniformity across pages.
---

# Visual Coherence Reviewer Skill

## Objetivo

Garantizar que el sitio web mantenga una identidad visual coherente en todas sus páginas y secciones, evitando mezclas extrañas de colores, tipografías, espaciados y estilos que puedan confundir al usuario o dañar la percepción de marca.

## Cuándo usar este skill

- Al revisar el diseño de un sitio web completo
- Cuando se agregan nuevas páginas o secciones
- Durante auditorías de diseño UI
- Al unificar múltiples diseños o templates
- Antes de lanzar cambios visuales importantes

## Proceso de revisión

### 1. Identificar el sistema de diseño actual

Primero, identifica los patrones visuales establecidos:

- **Colores primarios y secundarios**: Busca variables CSS, configuraciones de Tailwind, o definiciones en archivos de configuración
- **Tipografías**: Identifica las familias de fuentes usadas (títulos, cuerpo, acentos)
- **Espaciados**: Revisa la escala de espaciado (márgenes, paddings, gaps)
- **Bordes y sombras**: Identifica patrones de border-radius, box-shadow
- **Estados de interacción**: Hover, focus, active states

### 2. Escanear todas las páginas y componentes

Revisa sistemáticamente:

- **Archivos CSS/SCSS**: Busca inconsistencias en definiciones de colores, fuentes
- **Componentes React/Vue/Angular**: Verifica props de estilo inline
- **Templates HTML**: Revisa clases aplicadas
- **Archivos de configuración**: tailwind.config.js, theme.js, variables.scss

### 3. Detectar inconsistencias comunes

Busca específicamente:

- **Colores**: 
  - Mismo elemento con diferentes códigos hex en distintas páginas
  - Uso de colores hardcodeados en lugar de variables
  - Tonos similares pero no idénticos (ej: #333 vs #343434)
  
- **Tipografías**:
  - Diferentes font-family para el mismo tipo de contenido
  - Tamaños de fuente inconsistentes para jerarquías equivalentes
  - Pesos de fuente (font-weight) variables para elementos similares

- **Espaciados**:
  - Márgenes y paddings que no siguen la escala del diseño
  - Gaps entre elementos que varían sin razón aparente

- **Componentes**:
  - Botones con diferentes estilos en distintas secciones
  - Cards o contenedores con bordes/sombras inconsistentes
  - Formularios con estilos divergentes

### 4. Reportar hallazgos

Para cada inconsistencia encontrada:

1. **Ubicación exacta**: Archivo y línea de código
2. **Elemento afectado**: Qué componente o sección
3. **Tipo de inconsistencia**: Color, tipografía, espaciado, etc.
4. **Valor actual vs valor esperado**: Muestra la diferencia
5. **Recomendación**: Cómo unificar (qué valor usar como estándar)

### 5. Sugerir soluciones

Proporciona:

- **Variables CSS recomendadas**: Para centralizar colores y fuentes
- **Clases utilitarias**: Para estandarizar espaciados
- **Componentes reutilizables**: Para elementos repetidos
- **Documentación**: Sugerir crear un style guide o design tokens

## Ejemplo de output

```markdown
## Inconsistencias encontradas

### Colores
- **Header**: Usa #1a73e8 para enlaces
- **Footer**: Usa #1865c9 para enlaces (debería ser #1a73e8)
- **Ubicación**: src/components/Footer.tsx línea 45

### Tipografías
- **Títulos de sección**: 
  - Página de inicio: font-size 2rem, font-weight 700
  - Página de contacto: font-size 1.875rem, font-weight 600
- **Recomendación**: Unificar a 2rem, 700 usando variable --text-2xl

### Botones
- **CTA principal**: 3 variantes diferentes encontradas
  - Variante A: bg-blue-600, rounded-lg, px-6 py-3
  - Variante B: bg-blue-700, rounded-md, px-8 py-4
  - Variante C: bg-indigo-600, rounded-full, px-6 py-3
- **Recomendación**: Crear componente <Button variant="primary">
```

## Restricciones

- No sugieras cambios que rompan la accesibilidad (contraste WCAG)
- Considera si las diferencias son intencionales (ej: branding diferente para sub-marcas)
- Prioriza inconsistencias que afectan la experiencia del usuario

## Herramientas útiles

- Busca patrones con grep/regex en archivos de estilo
- Usa browser dev tools para inspeccionar estilos computados
- Considera herramientas como Stylelint para automatizar parte de la revisión

