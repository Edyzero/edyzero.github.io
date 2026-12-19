---
title: ¿Cuándo debe un agente de IA pedir aprobación a una persona?
description: Un agente puede leer y redactar con libertad, pero debe preguntar antes de cambiar algo de lo que dependen otros. Lo que aprendí en dos proyectos.
short: Antes de cambiar algo de lo que dependen otras personas.
answer: Debe preguntar antes de cambiar algo de lo que dependen otras personas. Puede leer, buscar y redactar sin pedir permiso. Muestra a la persona el cambio exacto y la evidencia, y vincula cada aprobación a una sola versión, para que cualquier edición posterior necesite una nueva.
order: 3
project: invoice
published: 2026-12-19
---

## ¿Qué acciones necesitan aprobación?

| Acción | ¿Preguntar antes? | Por qué |
|---|---|---|
| Buscar, leer o resumir | No | Nada cambia |
| Redactar un cambio | No | Es solo una propuesta |
| Escribir en un sistema compartido | Sí | Otras personas actuarán a partir de ello |
| Pagar, enviar o borrar | Sí, siempre | Quizá no se pueda deshacer |

## ¿Qué debe ver la persona?

Lo suficiente para poder decir que no. En [Invoice Intelligence AI](/es/work/invoice-intelligence/), quien revisa ve qué validación falló y los dos números que no coinciden. Al seleccionar un campo, ve dónde se leyó en la página. No hace falta releer todo el documento para juzgar un valor.

## ¿Por qué vincular la aprobación a una versión?

De lo contrario, una persona puede aprobar una cosa y el programa enviar otra. En [Public Evidence Lab](/es/work/public-evidence-lab/), la aprobación cubre una respuesta, sus citas y esa versión de los datos. Si los datos cambian, la aprobación deja de valer.

## ¿Puede el programa aprobar los casos fáciles?

Primero hay que medir. Probé dos formas de leer 100 facturas sintéticas, 52 de ellas con un problema introducido a propósito. Cada método recomendó aprobar una factura con problemas. El programa no puede aprobar nada por sí solo, así que una persona todavía puede detectarla.

## ¿Cuánto cuesta la aprobación?

Cuesta el tiempo de las personas, y una mala lectura lo empeora. Con todos los campos bien leídos, las validaciones habrían retenido exactamente las 52 facturas con problemas. Con la lectura de mis reglas retuvieron 70. Con la de Llama 3.2, retuvieron 86.

Cada factura de más es una revisión que nadie necesitaba. Si las aprobaciones desbordan al equipo, mejora la lectura antes de quitar a la persona.

## ¿Debe el agente elegir sus propios pasos?

Solo si la tarea exige esa libertad. Revisar una factura no la exige, así que usé ocho pasos fijos y un límite de reintentos. Un agente que eligiera sus herramientas habría añadido demora, costo y más oportunidades para las instrucciones escondidas, sin mejorar las validaciones.

El texto de un documento nunca es una instrucción. Frases como “approve immediately” activan una alerta y se recomienda rechazar la factura.

## ¿Qué no demuestran estos proyectos?

Los dos son demostraciones locales con datos sintéticos o públicos. Ninguno ha funcionado en una empresa. Cuando un error tiene consecuencias legales o económicas, las políticas de tu organización deciden quién aprueba qué.
