# 📚 Documentación de FinanceFlow

Aquí está **todo el detalle**. Cada parte del sistema (`backend/`, `frontend/`, `mobile/`…) tiene un README corto; si necesitas más, sigue los enlaces hasta esta carpeta.

La documentación está ordenada en **siete capas**, de lo general a lo operativo:

| Capa | Qué responde | Documentos clave |
|---|---|---|
| [`01-producto/`](01-producto/) | ¿Qué hace el sistema y para quién? | [Requerimientos](01-producto/requerimientos.md) · [Casos de uso (narrativas)](01-producto/casos_de_uso_narrativas.md) · Factibilidad, Visión y SRS (`.docx`) · [tablas de casos de uso](01-producto/casos-de-uso/) |
| [`02-arquitectura/`](02-arquitectura/) | ¿Cómo está construido? | [Arquitectura y tecnologías](02-arquitectura/arquitectura_tecnologias.md) · [Estructura del backend](02-arquitectura/backend_estructura.md) · [del frontend](02-arquitectura/frontend_estructura.md) · [Modelo MongoDB](02-arquitectura/modelo_mongodb.md) · [Diccionario de datos](02-arquitectura/diccionario_de_datos.md) · [Diagramas](02-arquitectura/diagramas.md) · SAD (`.docx`) |
| [`03-despliegue-y-operacion/`](03-despliegue-y-operacion/) | ¿Cómo se instala, se publica y se mantiene? | [Manual de despliegue](03-despliegue-y-operacion/MANUAL_DESPLIEGUE.md) · [Backend](03-despliegue-y-operacion/DEPLOY_BACKEND.md) · [Frontend](03-despliegue-y-operacion/DEPLOY_FRONTEND.md) · [Ambientes](03-despliegue-y-operacion/DOCUMENTO_CONFIGURACION_AMBIENTES_Y_DESPLIEGUE.md) · [Manual técnico](03-despliegue-y-operacion/manual_tecnico.md) · [Manual de usuario](03-despliegue-y-operacion/manual_de_usuario.md) · [Backup](03-despliegue-y-operacion/BACKUP_ESTRATEGICO.md) |
| [`04-seguridad-y-legal/`](04-seguridad-y-legal/) | ¿Es seguro y cumple la ley? | [Auditoría de seguridad](04-seguridad-y-legal/AUDITORIA_SEGURIDAD.md) · [Revisión de código](04-seguridad-y-legal/REPORTE_HALLAZGOS_REVISION_CODIGO.md) · [Cumplimiento de seguridad](04-seguridad-y-legal/ANALISIS_CUMPLIMIENTO_SEGURIDAD.md) · [Plan legal Perú (Ley 29733)](04-seguridad-y-legal/PLAN_CUMPLIMIENTO_LEGAL_PERU.md) |
| [`05-pruebas/`](05-pruebas/) | ¿Cómo se prueba y qué resultados hay? | [Guía rápida de pruebas](05-pruebas/tests_README.md) · [Guía de ejecución](05-pruebas/GUIA_EJECUCION_PRUEBAS.md) · [Plan de pruebas](05-pruebas/PLAN_DE_PRUEBAS_SOFTWARE_FINANCEFLOW.md) · Plan y Evidencia de casos (`.docx`) · [evidencia CAP04](05-pruebas/evidencia_cap04/) |
| [`06-negocio/`](06-negocio/) | ¿Cómo se sostiene económicamente? | [Monetización](06-negocio/monetization_strategy.md) · [Costos en la nube](06-negocio/cloud_pricing_scale.md) · [Plan de pagos](06-negocio/plan_pagos_real.md) · [Modelo Canvas](06-negocio/modelo_canvas.html) |
| [`07-gestion/`](07-gestion/) | ¿Cómo se planificó y gestionó el proyecto? | [Informe ejecutivo](07-gestion/INFORME_EJECUTIVO_SISTEMA.md) · [Metodología Scrum](07-gestion/documento_metodologia_scrum.md) · [Planes de iteración](07-gestion/planes-de-iteracion/) · [Matriz de trazabilidad](07-gestion/matriz_de_trazabilidad.md) · [Plan de riesgos](07-gestion/plan_de_riesgos.md) · Gantt (`.xlsx`) |

## 🧭 ¿Qué busco?

| Si quiero… | Voy a… |
|---|---|
| Entender qué hace el sistema | `01-producto/` |
| Entender cómo está armado el código | `02-arquitectura/` (y el README del módulo) |
| Publicarlo o configurarlo | `03-despliegue-y-operacion/` |
| Revisar seguridad o privacidad | `04-seguridad-y-legal/` |
| Ejecutar o revisar las pruebas | `05-pruebas/` |

## ✍️ Convenciones

- Los documentos **escritos a mano** (`.md`) son la fuente de verdad; los `.docx`, `.pdf` y `.xlsx` son entregables formales.
- Los enlaces entre documentos son **relativos**, para que funcionen en GitHub y en cualquier computadora.
- Material de exposición del curso (guiones, presentaciones) **no se versiona**: vive en carpetas `_curso/` ignoradas por Git.
