# Plan de cumplimiento legal (Perú) — FinanceFlow

**Objetivo:** cubrir lo indispensable de la **Ley 29733** (datos personales) y su Reglamento, y del **Código de Protección al Consumidor (Ley 29571)** con el **Libro de Reclamaciones virtual**. OWASP e ISO 27001 van después, en otro plan.
**Base:** `documentacion/ANALISIS_CUMPLIMIENTO_SEGURIDAD.md`.
**Para el agente que ejecute esto:** haz **una fase por sesión**, en orden. Antes de cada cambio lee el archivo; después corre `npm run test:backend` y `npm run test:frontend` (deben seguir 230 y 105 en verde, más los tests nuevos). Lo marcado **(verificar)** es un dato legal: confírmalo en gob.pe / El Peruano y **no inventes artículos ni plazos**; si no puedes confirmarlo, déjalo como `[VERIFICAR]` en el texto. No es asesoría legal.

---

## Fase 0 · Decisión previa (el usuario, 1 min)
- [x] ¿Hay usuarios reales o cobros reales? **Respuesta (20/11/2026): SÍ hay usuarios reales y SÍ hay cobros reales.** Por tanto todo el plan aplica, no es opcional. **Orden de ejecución: el numérico (Fase 1 → 2 → 3 → 4 → 5 → 6)**, porque la prioridad del usuario es la protección de datos personales. Las Fases 3 y 4 son rápidas y pueden hacerse en cualquier momento. Además, adelantar del plan siguiente: **firma de webhook e idempotencia de pagos Culqi**, porque ya hay dinero real.

## Fase 1 · Consentimiento y política de privacidad (Ley 29733)
1. **`frontend/src/pages/PrivacidadPage.jsx`** — completar sin borrar lo que ya está:
   - Responsable del tratamiento (nombre del proyecto, contacto, correo para derechos ARCO).
   - **Transferencia internacional**: lista de proveedores con país (hosting backend y frontend, MongoDB, Google Gemini para OCR, Sentry, correo). Sacar la lista real de `backend/.env.example`, `render.yaml`/`vercel.json` y `package.json`.
   - Qué datos se recogen (cuenta, movimientos, imágenes de comprobantes), para qué, cuánto tiempo se guardan y qué pasa al eliminar la cuenta.
   - Cómo ejercer ARCO (acceso, rectificación, cancelación, oposición) y en qué plazo se responde **(verificar plazo)**.
   - Fecha y **versión** de la política (p. ej. `v1.0 — 20/11/2026`).
2. **Registro (`RegisterPage.jsx` + `backend/schemas/auth.schema.js` + `usuario.model.js`)**:
   - Casilla **obligatoria** «Acepto la Política de Privacidad y los Términos» (sin marcar por defecto, con enlaces).
   - Guardar en el usuario: `consentimiento: { version, fecha }`. El backend rechaza el registro sin consentimiento (Zod).
   - Tests: registro sin casilla → 400; con casilla → guarda versión y fecha.
3. **OCR con Gemini**: antes del primer escaneo, aviso de que la imagen se envía a un proveedor externo (Google) y se procesa fuera del Perú. Una vez aceptado, no volver a mostrarlo (guardar en el usuario, no en `localStorage`).

**Hecho cuando:** la política tiene las 6 secciones, el registro exige y guarda el consentimiento, y los tests pasan.

> **Estado: ejecutada el 20/11/2026 (sin commit ni despliegue).** Backend 22 suites / 241 pruebas, frontend 16 suites / 111 pruebas, todas en verde. Se cambió también la app móvil (`RegisterScreen.js`, `api.js`) porque usa la misma ruta de registro; sus pruebas no corren por un problema previo de configuración de Jest (no se tocó).
> **Pendiente del usuario antes de desplegar:** (1) ~~titular~~ ya completado con los datos de la consulta RUC (persona natural); (2) ~~correo de contacto~~ ya cambiado a `financeflowvalt@gmail.com`; (3) confirmar la región real (el usuario supone EE.UU. por usar planes gratuitos; no verificado) de MongoDB Atlas, Render, Vercel, Sentry y Brevo (la tabla dice «Estados Unidos*»); (4) **desplegar backend y frontend a la vez** y publicar la app móvil nueva, porque un backend nuevo con una app móvil vieja no deja registrar usuarios.

## Fase 2 · Derechos ARCO funcionando
1. **Acceso / portabilidad**: endpoint `GET /api/usuarios/me/export` (con `auth`, solo los datos del propio usuario) que devuelve JSON con perfil y movimientos, **sin** hash de contraseña, secreto TOTP ni tokens. Botón «Descargar mis datos» en `ProfilePage.jsx`. Tests: devuelve solo lo del usuario; no incluye campos sensibles; otro usuario no puede pedirlo.
2. **Cancelación (supresión)**: revisar qué hace hoy «Eliminar cuenta». Si es **soft delete**, la ley pide suprimir: borrar o **anonimizar** usuario, movimientos, imágenes y recordatorios. Si se conserva algo (p. ej. registro de pagos por obligación contable), documentarlo en la política. Test: tras eliminar, no quedan datos personales del usuario en la base.
3. **Rectificación**: confirmar que el perfil permite editar nombre/correo (ya existe `editarUsuario`).

**Hecho cuando:** un usuario puede descargar y borrar sus datos él mismo, con tests.

## Fase 3 · Libro de Reclamaciones virtual (Ley 29571)
Obligatorio si se venden servicios (plan Pro) a consumidores.
1. **Modelo** `backend/database/reclamo.model.js`: código correlativo, fecha, datos del consumidor (nombre, documento, domicilio, correo, teléfono), si es menor de edad (+ datos del apoderado), bien contratado, monto, tipo (**Reclamo** / **Queja**), detalle, pedido, estado, respuesta, fecha de respuesta.
2. **Ruta** `POST /api/reclamos` (pública, con rate limit y validación Zod) y `GET /api/admin/reclamos` + responder (solo `isAdmin`).
3. **Al registrar**: mostrar la hoja con su código y enviar **copia por correo** al consumidor.
4. **Frontend**: página `/libro-reclamaciones` con el formulario y la **leyenda oficial** del formato **(verificar texto y campos exactos en la norma vigente del Libro de Reclamaciones)**. Enlace con el **ícono/aviso del Libro de Reclamaciones** en el footer, visible en todas las páginas.
5. **Plazo de respuesta** al consumidor **(verificar: la norma actual fija días hábiles)** — mostrarlo en la página y en el panel admin.
6. Tests: crear reclamo válido → 201 con código; campos faltantes → 400; listar sin admin → 403.

**Hecho cuando:** cualquiera puede registrar un reclamo desde el footer, recibe constancia y el admin lo ve y responde.

## Fase 4 · Términos de uso
1. Página `/terminos`: qué es el servicio, plan gratuito y Pro, precio, renovación y cancelación, que la app **no es asesoría financiera**, uso prohibido (cita la **Ley 30096** de delitos informáticos), limitación de responsabilidad, ley aplicable (Perú), contacto. Versión y fecha.
2. Enlace en footer y en la casilla de registro (Fase 1).

## Fase 5 · Medidas de seguridad e incidentes (documentos)
El Reglamento exige medidas de seguridad documentadas **(verificar alcance en el Reglamento vigente)**.
1. `documentacion/MEDIDAS_SEGURIDAD_DATOS.md` (1–2 páginas): quién accede a los datos, controles técnicos que **ya existen** (hash, MFA, rate limit, filtro por dueño, CORS, Helmet, logs redactados), copias de seguridad, retención.
2. `documentacion/PROCEDIMIENTO_INCIDENTES.md`: cómo detectar, contener, a quién avisar (usuarios afectados y Autoridad Nacional de Protección de Datos Personales) y en qué plazo **(verificar plazo)**, y registro del incidente.
3. **Inscripción del banco de datos** en el Registro Nacional de Protección de Datos Personales **(verificar procedimiento en gob.pe)**: si es solo académico, dejar constancia de que se haría antes de operar con usuarios reales.

## Fase 6 · Cierre
- [ ] Footer con: Privacidad · Términos · Libro de Reclamaciones (+ aviso demo si aplica).
- [ ] Actualizar `ANALISIS_CUMPLIMIENTO_SEGURIDAD.md` (sección 3) con lo hecho.
- [ ] Suite completa en verde y número final de tests anotado.

---

### Fuera de este plan (siguiente etapa: OWASP / ISO 27001)
Sanitización NoSQL global, token en cookie `httpOnly`, idempotencia y firma de pagos Culqi, `npm audit`, mapeo al Anexo A de ISO 27001.
