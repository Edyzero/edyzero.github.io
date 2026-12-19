---
title: ¿Cómo comprobar que una cita de la IA respalda la afirmación?
description: Una cita auténtica puede acompañar una respuesta falsa. Cuatro comprobaciones para sistemas RAG, con ejemplos reales de mis pruebas.
short: Revisa por separado la fuente, el respaldo, la cobertura y los rechazos.
answer: Comprueba cuatro cosas por separado. ¿Existe la fuente, respalda la afirmación, la respuesta cubre toda la pregunta y, si hubo un rechazo, estaba justificado? En mis pruebas, una respuesta falsa tenía una cita auténtica y mi puntuación automática la dio por buena.
order: 2
project: evidence
published: 2026-12-19
---

## ¿Por qué no basta una cita auténtica?

Solo demuestra que la fuente existe. Le pedí a un Llama 3.2 local que explicara por qué una población total no es una densidad ni una tasa de crecimiento. Respondió, en inglés, que la población total es la población final menos la inicial, dividida entre la inicial y multiplicada por 100.

Esa es la fórmula del cambio porcentual. El texto citado era auténtico y daba bien la fórmula. El modelo la aplicó al concepto equivocado y, cuando el mismo modelo revisó la respuesta, la aprobó.

## ¿Cuáles son las cuatro comprobaciones?

| Comprobación | Pregunta | Quién puede hacerla |
|---|---|---|
| Fuente | ¿El texto existe y la cita es exacta? | Código |
| Respaldo | ¿Dice esto, y sobre lo mismo? | Una persona |
| Cobertura | ¿Responde a todas las partes de la pregunta? | Una persona |
| Rechazo | Si no respondió, ¿de verdad faltaba evidencia? | Código, si tienes las respuestas esperadas |

Otro modelo puede ayudar con el respaldo y la cobertura, pero antes compáralo con respuestas calificadas por una persona. El mío aprobó su propio error.

## ¿Qué pasó por alto mi puntuación automática?

Hice 60 preguntas dos veces. La aplicación dio el tipo de respuesta esperado en 104 de 120 intentos. Esa puntuación solo mira si respondió, rechazó o avisó de un conflicto cuando correspondía. La respuesta falsa de arriba cuenta entre las 104.

## ¿El problema era la búsqueda?

Casi nunca. La aplicación rechazó por error 16 veces, y en todas la búsqueda ya había encontrado los documentos necesarios. En una sola pregunta la búsqueda omitió un documento. La aplicación la respondió las dos veces, y mal. Es el ejemplo de arriba.

Es decir, calló cuando tenía la evidencia y habló cuando no la tenía. Mejorar solo la búsqueda no habría corregido los rechazos.

## ¿Por dónde empezaría?

1. Deja que el modelo elija un texto y que el código añada la cita. Así no puede inventar una referencia.
2. Envía las preguntas sobre cantidades a una base de datos. En mi aplicación, esas preguntas dieron la respuesta esperada en 28 de 28 intentos.
3. Lee una muestra a mano e incluye respuestas que la puntuación dio por buenas.
4. Registra por separado las respuestas falsas y los rechazos injustificados. Corregir unas puede empeorar los otros.

## ¿Qué no demuestra esta prueba?

Las preguntas se escribieron con un asistente de IA y ya se habían usado en pruebas anteriores. Nadie independiente ha calificado las respuestas. Tómalas como ejemplos de cómo falla un sistema. No indican con qué frecuencia fallarán otros.
