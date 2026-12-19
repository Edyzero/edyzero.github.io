---
title: ¿Conviene leer facturas con reglas o con un modelo de lenguaje?
description: Las reglas ganaron con diseños conocidos y un Llama 3.2 local ganó con uno nuevo. Resultados con 100 facturas sintéticas y cuándo usar cada método.
short: Reglas para los diseños que conoces y un modelo para los que no.
answer: Usa reglas para los diseños que conoces y recurre a un modelo de lenguaje cuando el diseño es nuevo. En 100 facturas sintéticas, mis reglas obtuvieron una puntuación F1 de 94.0% y tardaron normalmente 16 milisegundos. Un Llama 3.2 local obtuvo 88.9% y tardó 1.2 segundos. En las 24 facturas con un diseño que ninguno había visto ganó el modelo, 89.9% contra 84.5%.
order: 1
project: invoice
published: 2026-12-19
---

## ¿Qué medí?

Los dos métodos leyeron las mismas 100 facturas y comparé cada campo con la respuesta conocida. Las reglas buscan rótulos y patrones en el texto. El modelo es Llama 3.2, que se ejecuta en mi computadora y lee el mismo texto.

<div class="numbers">

| Medida | Reglas | Llama 3.2 |
|---|---|---|
| Puntuación F1, las 100 facturas | 94.0% | 88.9% |
| Puntuación F1, 24 con diseño nuevo | 84.5% | 89.9% |
| Importes leídos bien, diseño nuevo | 67.6% | 83.8% |
| Tiempo normal por factura | 16 ms | 1,213 ms |

</div>

## ¿Por qué fallaron las reglas con un diseño nuevo?

Las reglas encuentran un valor por su rótulo. El diseño nuevo llamaba al total “Balance Payable”, una frase que mis reglas no conocían, así que no devolvieron ningún total. En algunas páginas también tomaron una línea de letra pequeña como nombre del proveedor.

El modelo tampoco había visto esos rótulos, pero se adaptó mejor a las palabras desconocidas.

## ¿En qué falló el modelo?

Sobre todo, dejó campos vacíos. En una factura con columna lateral no devolvió fechas, subtotal, impuesto ni total. En otra puso al comprador como proveedor. Los malos escaneos también le afectaron más: en las 10 imágenes degradadas obtuvo 83.1% y las reglas, 94.4%.

## ¿Cuál conviene elegir?

| Método | Cuándo conviene | Qué vigilar |
|---|---|---|
| Reglas | Conoces los diseños e importa el volumen o la velocidad | Un rótulo nuevo puede ocultar un valor |
| Modelo de lenguaje | Los diseños varían y no puedes preverlos | Campos vacíos y más espera |
| Primero reglas, luego el modelo | Conoces la mayoría de los diseños, pero llegan algunos nuevos | Comprueba que el modelo asigne cada importe al campo correcto |
| Modelo que lee la imagen | El diseño aporta información que se pierde en el texto | No he probado ninguno. Revisa adónde se envían los documentos |

## ¿Qué no debe decidir el modelo?

La aprobación. Con los dos métodos, código normal revisa la aritmética, la orden de compra y los duplicados, y una persona aprueba. Cuando los campos se leyeron bien, esas validaciones detectaron todos los errores introducidos a propósito y no dieron falsas alarmas.

Los errores de lectura siguen importando. Con cada método, una factura con problemas de las 100 recibió una recomendación de aprobación.

## ¿Qué no demuestra esta prueba?

Las facturas son sintéticas y, por eso, más limpias que las reales. Comparé un solo modelo con un solo conjunto de reglas. Al mejorar las reglas, la puntuación F1 en los 75 PDF digitales subió de 93.9% a 96.1%. En una [segunda prueba con los 100 casos](https://github.com/Edyzero/invoice-intelligence-ai/blob/main/docs/model-evaluation.md#6-local-fallback), pedirle al modelo los importes que faltaban ayudó, pero se le siguió escapando una factura sin número.

Antes de elegir, aparta algunos documentos tuyos, incluido un diseño que nadie haya revisado, y prueba los dos métodos.
