# Análisis de cumplimiento de seguridad — FinanceFlow (20/11/2026)

**Alcance:** revisión rápida del código (`backend/`, `frontend/src/`) buscando evidencia de cada control, más `AUDITORIA_SEGURIDAD.md`. **No** es una auditoría completa ni un pentest.
**Etiquetas:** ✅ visto en el código · 📄 según `AUDITORIA_SEGURIDAD.md` (no re-verificado) · ⚠️ parcial · ❌ no encontrado · ❓ verificar (dato legal o de proveedor).

## 1. Qué norma aplica y qué significa "cumplir"

| Marco | ¿Obligatorio para ti? | Qué se puede decir |
|---|---|---|
| **OWASP Top 10 / ASVS** | No es ley; es la referencia técnica | "Alineado con OWASP Top 10 y ASVS nivel 1" si se cierran los pendientes de abajo |
| **ISO/IEC 27001** | No. Se certifica una **organización** (su sistema de gestión), no una web. En Perú (NTP-ISO/IEC 27001) es obligatoria solo para **entidades públicas** | "Controles alineados con el Anexo A de ISO 27001", nunca "cumple ISO 27001" |
| **Ley 29733** (Protección de Datos Personales) y su Reglamento | **Sí**, si tratas datos de personas en Perú | Es la que más pesa: datos financieros y correos de usuarios |
| **Ley 29571** (Código del Consumidor) + Libro de Reclamaciones | **Sí**, si vendes el plan Pro a consumidores | Libro de Reclamaciones virtual visible en la web ❓ |
| **Ley 30096** (Delitos Informáticos) | Castiga al atacante; no te impone controles | Útil citarla en los Términos de uso |
| **PCI DSS** (tarjetas) | Se reduce si **la tarjeta nunca toca tu servidor** (tokenización de Culqi) | Verificar que el frontend usa el checkout/tokenización de Culqi |

## 2. Estado por control (OWASP Top 10)

| OWASP | Control | Estado | Evidencia / pendiente |
|---|---|---|---|
| A01 Control de acceso | Filtro por dueño (anti-IDOR) | ✅ | `req.user.id` en controladores de movimientos, cierres, usuarios |
| A01 | IDOR en estado de plan, endpoints dev sin auth | 📄 | Resueltos según la auditoría (#2, #4, #8) |
| A02 Criptografía | Contraseñas con hash | ✅ | bcrypt |
| A02 | Secreto JWT sin valor por defecto | 📄 | Auditoría #1 |
| A03 Inyección | Validación de entrada | ⚠️ | Zod en rutas de auth/movimientos; **no hay sanitización NoSQL global** (`$ne`, `$gt`). Confirmar que *todas* las rutas validan con Zod o añadir `sanitizeFilter` de Mongoose |
| A04 Diseño | Límite de uso de IA (OCR) atómico | 📄 | Auditoría #9 |
| A05 Configuración | Helmet, CORS con lista blanca, `trust proxy`, errores sin detalles | ✅ / 📄 | `app.js:109` y auditoría #6, #11 |
| A06 Componentes | Dependencias sin CVE | ⚠️ | Correr `npm run audit:backend` y `audit:frontend` antes de cada entrega |
| A07 Autenticación | Rate limit en login, MFA TOTP, `jwt.verify` (no `decode`) | ✅ | `middlewares/rateLimit.js`, `utils/totp.js`, `middlewares/auth.js` |
| A07 | **Token JWT en `localStorage`** | ⚠️ | `authService.js:53`. Un XSS lo roba. Ideal: cookie `httpOnly`+`Secure`+`SameSite`; mínimo: expiración corta + CSP estricta |
| A08 Integridad | Firma de webhook de pagos (fail-closed) | 📄 | Auditoría #3 (MercadoPago). **No vi verificación de firma para Culqi**: si Culqi envía webhooks, verificar su firma |
| A08 | Idempotencia de cobros | ❌ | No encontré clave de idempotencia en pagos (el Plan la menciona en CDP-10: confirmar) |
| A09 Registro | Logs de auditoría y datos sensibles redactados | ✅ / 📄 | `logs.controller.js`, auditoría #5 |
| A10 SSRF | URLs externas controladas | ❓ | No revisado |

## 3. Ley 29733 (Protección de Datos Personales)

| Obligación | Estado | Evidencia / acción |
|---|---|---|
| Política de privacidad con finalidad, derechos ARCO, plazo de conservación, transferencias | ✅ | `PrivacidadPage.jsx` cita la Ley 29733 y esos puntos |
| Consentimiento (cookies y registro) | ⚠️ | Hay `CookieBanner`; falta confirmar casilla de aceptación de la política **en el registro** |
| Derecho de supresión y acceso | ✅ / ⚠️ | Eliminar cuenta existe; exportar datos solo aparece en el SDK, confirmar que el usuario lo puede usar |
| **Transferencia internacional** (servidores fuera del Perú: hosting, MongoDB, Gemini, Sentry) | ⚠️ | Declararla con nombre del proveedor y país en la política |
| **Inscripción del banco de datos** ante la Autoridad Nacional de Protección de Datos Personales | ❌ ❓ | No hay mención. Obligatoria para quien opera el servicio; en un proyecto académico, decláralo como pendiente |
| Medidas de seguridad y aviso de incidentes | ⚠️ ❓ | El reglamento vigente exige medidas documentadas y notificar incidentes a la Autoridad; verificar plazo en el texto oficial |
| Minimizar datos en Sentry y logs | ⚠️ | Confirmar que Sentry no envía correo/IP del usuario (`sendDefaultPii` no está activado: bien) |

## 4. Plan para cerrar brechas (orden sugerido)

1. **Libro de Reclamaciones virtual** y **Términos de uso** (enlace en el footer) — rápido, obligatorio si se cobra.
2. **Política de privacidad**: añadir transferencias internacionales con proveedores y países, y casilla de aceptación en el registro.
3. **Sanitización NoSQL global** (`mongoose.set('sanitizeFilter', true)`) y revisar que toda ruta valide con Zod.
4. **Token en cookie `httpOnly`** o, si no da tiempo, CSP estricta + expiración corta del JWT.
5. **Idempotencia y firma** en pagos con Culqi.
6. **`npm audit`** en backend y frontend, y registrar el resultado.
7. Documento corto de **controles alineados al Anexo A de ISO 27001** (acceso, criptografía, registro, respaldo, gestión de incidentes) — para la exposición, no como certificación.

## 5. Límites de este análisis

- Lo marcado 📄 se toma de `AUDITORIA_SEGURIDAD.md`; no se re-ejecutó ni se re-leyó cada arreglo.
- No se revisaron: despliegue real, cabeceras en producción, SSRF, panel `admin-dashboard/`, app `mobile/`.
- Lo legal (❓) se basa en conocimiento general de las normas: confirmar artículos y plazos en el texto oficial (El Peruano / gob.pe) antes de citarlos en un documento formal. Esto no es asesoría legal.
