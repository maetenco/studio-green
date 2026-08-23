---
name: faq-generator
description: Genera preguntas frecuentes (FAQ) basadas en la información del negocio, contenido web y preguntas reales de clientes. Use this skill when creating FAQ sections, improving customer support content, or anticipating user questions.
---

# FAQ Generator Skill

## Objetivo

Crear una sección de Preguntas Frecuentes (FAQ) completa y útil que anticipe las dudas reales de los clientes, basándose en la información del negocio, el contenido existente del sitio web, y las preguntas típicas que los usuarios harían en cada etapa del customer journey.

## Cuándo usar este skill

- Al crear una nueva sección de FAQ desde cero
- Para expandir o actualizar FAQs existentes
- Al lanzar nuevos productos o servicios
- Cuando el equipo de soporte recibe muchas preguntas repetidas
- Para mejorar la conversión respondiendo objeciones comunes

## Proceso de generación

### 1. Analizar el negocio y su oferta

Primero, comprende profundamente:

- **Qué vende el negocio**: Productos, servicios, suscripciones
- **Público objetivo**: Quiénes son los clientes, sus necesidades, nivel de conocimiento
- **Propuesta de valor única**: Qué los diferencia de la competencia
- **Modelo de negocio**: E-commerce, SaaS, servicios profesionales, etc.
- **Proceso de compra/contratación**: Cómo se convierte un visitante en cliente

### 2. Extraer información del sitio web

Revisa exhaustivamente:

- **Página de inicio**: Mensaje principal, beneficios destacados
- **Página de producto/servicio**: Características, especificaciones, precios
- **Página "Sobre nosotros"**: Historia, misión, equipo
- **Página de contacto**: Ubicación, horarios, canales de atención
- **Blog o recursos**: Contenido educativo que indica dudas comunes
- **Términos y condiciones**: Políticas de envío, devoluciones, privacidad
- **Testimonios o casos de éxito**: Qué valoran los clientes actuales

### 3. Identificar preguntas por categoría

Organiza las FAQs en grupos lógicos:

#### A. Preguntas sobre el producto/servicio
- ¿Qué es [producto/servicio] y cómo funciona?
- ¿Qué problemas resuelve?
- ¿Qué características incluye?
- ¿Hay diferentes versiones o planes?
- ¿Es compatible con [X]?

#### B. Preguntas sobre precios y pagos
- ¿Cuánto cuesta?
- ¿Hay descuentos por volumen o anualidad?
- ¿Qué métodos de pago aceptan?
- ¿Puedo cancelar en cualquier momento?
- ¿Hay costos ocultos o adicionales?

#### C. Preguntas sobre implementación/uso
- ¿Qué necesito para empezar?
- ¿Cuánto tiempo toma configurar/implementar?
- ¿Ofrecen capacitación o onboarding?
- ¿Qué tan difícil es de usar?
- ¿Necesito conocimientos técnicos?

#### D. Preguntas sobre soporte y atención
- ¿Cómo puedo obtener ayuda?
- ¿Qué horarios de atención tienen?
- ¿Ofrecen soporte en español?
- ¿Cuál es el tiempo de respuesta promedio?
- ¿Tienen documentación o tutoriales?

#### E. Preguntas sobre seguridad y confianza
- ¿Mis datos están seguros?
- ¿Cumplen con [regulación específica]?
- ¿Puedo exportar mis datos?
- ¿Qué pasa si quiero cambiar de proveedor?
- ¿Tienen garantía de satisfacción?

#### F. Preguntas sobre envíos/entregas (si aplica)
- ¿Cuánto tiempo tarda el envío?
- ¿Hacen envíos internacionales?
- ¿Puedo rastrear mi pedido?
- ¿Qué pasa si el producto llega dañado?
- ¿Tienen política de devoluciones?

### 4. Priorizar preguntas por relevancia

No todas las preguntas merecen estar en la FAQ principal. Prioriza basándote en:

- **Frecuencia**: ¿Qué tan seguido se hace esta pregunta?
- **Impacto en conversión**: ¿Responder esto ayuda a cerrar ventas?
- **Momento en el customer journey**: ¿Es una duda de descubrimiento, consideración o decisión?
- **Diferenciación**: ¿Esta respuesta destaca algo único del negocio?
- **Objeciones comunes**: ¿Esto elimina una barrera de compra?

### 5. Redactar respuestas efectivas

Para cada pregunta, la respuesta debe:

- **Ser directa**: Responde en la primera oración
- **Incluir detalles específicos**: Números, tiempos, nombres concretos
- **Usar el tono del negocio**: Formal, amigable, técnico según corresponda
- **Anticipar follow-ups**: Responde también lo que preguntarían después
- **Incluir CTAs cuando aplique**: "Contáctanos para...", "Empieza gratis aquí..."
- **Mantener longitud adecuada**: 2-5 oraciones para la mayoría, párrafos más largos solo si es necesario

### 6. Estructurar para UX

Organiza la FAQ para que sea fácil de navegar:

- **Agrupar por categorías** con títulos claros
- **Usar formato acordeón** para preguntas individuales
- **Incluir buscador** si hay más de 15 preguntas
- **Añadir enlaces internos** a páginas relevantes
- **Considerar schema markup** para rich snippets en Google

## Ejemplo de output

```markdown
# Preguntas Frecuentes - [Nombre del Negocio]

## Sobre el Servicio

**¿Qué es [Servicio] y cómo funciona?**
[Servicio] es una plataforma que [propuesta de valor en 1 oración]. Funciona conectando [X] con [Y] a través de [tecnología/proceso]. Los usuarios pueden [beneficio principal] en menos de [tiempo].

**¿Qué incluye el plan básico?**
El plan básico incluye:
- [Característica 1]
- [Característica 2]
- [Característica 3]
- Soporte por email con respuesta en 24 horas
- Acceso a [recurso o funcionalidad]

## Precios y Pagos

**¿Cuánto cuesta y puedo cambiar de plan después?**
Nuestros planes comienzan en $[X]/mes. Puedes actualizar, degradar o cancelar tu plan en cualquier momento desde tu panel de control, sin penalizaciones. Los cambios de plan se reflejan inmediatamente y el ajuste de precio se aplica en tu próxima facturación.

**¿Qué métodos de pago aceptan?**
Aceptamos tarjetas de crédito (Visa, MasterCard, American Express), PayPal, y transferencia bancaria para planes anuales. Todas las transacciones están protegidas con encriptación SSL de 256 bits.

## Soporte y Atención

**¿Cómo puedo obtener ayuda si tengo problemas?**
Ofrecemos soporte a través de:
- Centro de ayuda con artículos y tutoriales (disponible 24/7)
- Chat en vivo (lunes a viernes, 9am-6pm [zona horaria])
- Email a soporte@[dominio].com (respuesta en menos de 24 horas)
- Webinars semanales de capacitación (registro gratuito)
```

## Restricciones

- No inventes información que no esté verificada en el sitio web o materiales del negocio
- Evita jerga técnica innecesaria si el público es general
- No hagas promesas que el negocio no pueda cumplir
- Mantén el tono consistente con la voz de marca existente

## Herramientas útiles

- Extrae texto de páginas web con herramientas de scraping ético
- Usa análisis de búsqueda en el sitio para encontrar qué buscan los usuarios
- Revisa tickets de soporte reales si están disponibles
- Considera usar schema.org FAQPage para SEO

