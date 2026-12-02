# 💎 FinanceFlow

**Gestión financiera personal y de pequeños negocios, con lectura automática de comprobantes mediante IA.**

[![CI](https://github.com/KrCrimson/FinanceFlow/actions/workflows/ci.yml/badge.svg)](https://github.com/KrCrimson/FinanceFlow/actions/workflows/ci.yml)
![Node](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%209-47A248?logo=mongodb&logoColor=white)

[Qué hace](#-qué-hace) · [Arquitectura](#-arquitectura) · [Empezar](#-empezar-en-local) · [Pruebas](#-pruebas) · [Seguridad](#-seguridad-y-privacidad) · [Despliegue](#-despliegue) · [Documentación](#-documentación)

---

## 🌟 ¿Qué es?

FinanceFlow permite registrar ingresos y egresos, ver en qué se gasta el dinero, planificar compras y cerrar la caja cada día o mes. En lugar de teclear cada gasto, el usuario puede fotografiar un comprobante y la IA extrae el monto, la fecha y la categoría.

Está disponible como **aplicación web** y como **app móvil**, ambas sobre la misma API.

## 🚀 Qué hace

| Módulo | Descripción |
|---|---|
| 📊 **Panel** | Totales de ingresos, egresos y balance del mes, movimientos recientes y alertas de consumo por categoría |
| 💸 **Movimientos** | Ingresos y egresos con categoría y fecha, ingresos constantes (mensuales) y desactivación lógica que conserva el historial |
| 🔒 **Cierres de caja** | Cierre diario y mensual (el mensual pide contraseña); un periodo cerrado no admite nuevos movimientos |
| 🛒 **Planificador de compras** | Metas planificadas que se convierten en compra al marcarlas |
| 🔔 **Recordatorios** | Pagos pendientes con monto, fecha de vencimiento y contacto |
| 📈 **Reportes** | Gráficos y filtros por periodo |
| 🧾 **OCR de comprobantes** | Lectura de fotos con Google Gemini. 5 escaneos al mes gratis; ilimitado con el plan **Pro** |
| 💳 **Plan Pro** | Suscripción con pagos mediante **Culqi** |
| 🛡️ **Cuenta segura** | Verificación en dos pasos (TOTP), recuperación de contraseña por correo y eliminación de cuenta |
| 🇵🇪 **Privacidad** | Consentimiento expreso para registrarse y para enviar imágenes al OCR (Ley 29733) |
| 👑 **Administración** | Portal con métricas y búsqueda de usuarios, restringido a administradores |

## 🏗️ Arquitectura

```mermaid
graph TD
    Web["🖥️ Web · React 18"]
    Movil["📱 Móvil · Expo / React Native"]

    subgraph API["⚙️ API REST · Node.js + Express 5"]
        MW["Helmet · CORS · límites de intentos · validación Zod"]
        SV["Rutas → controladores → servicios"]
    end

    DB[("🍃 MongoDB · Mongoose")]
    Gemini["🧠 Google Gemini (OCR)"]
    Culqi["💳 Culqi (pagos)"]
    Correo["✉️ Correo (recuperación de contraseña)"]
    Sentry["📡 Sentry"]

    Web --> MW
    Movil --> MW
    MW --> SV
    SV --> DB
    SV --> Gemini
    SV --> Culqi
    SV --> Correo
    Web -.-> Sentry
    API -.-> Sentry
```

### Estructura del repositorio

| Carpeta | Contenido |
|---|---|
| [`backend/`](backend/README.md) | API REST (Express 5, Mongoose 9, JWT, Zod) |
| [`frontend/`](frontend/README.md) | Aplicación web (React 18, React Router 7, Tailwind, Recharts) |
| [`mobile/`](mobile/README.md) | App móvil (Expo SDK 54, React Native) |
| [`sdk/`](sdk/README.md) | Cliente de la API |
| [`admin-dashboard/`](admin-dashboard/README.md) | Versión estática e independiente del portal de administración |
| [`scripts/`](scripts/README.md) | Detector de secretos y revisión previa al despliegue |
| [`documentacion/`](documentacion/README.md) | Toda la documentación, ordenada por capas |
| `.github/workflows/` | CI en GitHub Actions |

## 💻 Empezar en local

**Requisitos:** Node.js 20 o superior y Git. MongoDB es opcional: en desarrollo, si no defines `MONGODB_URI`, el backend arranca con una base temporal en memoria.

```bash
git clone https://github.com/KrCrimson/FinanceFlow.git
cd FinanceFlow
```

### 1. Backend (puerto 5000)

```bash
cd backend
cp .env.example .env      # completa los valores; los secretos nunca se suben al repositorio
npm install
npm start                 # API en http://localhost:5000  ·  salud: GET /api/health
```

Variables principales (`backend/.env.example`): `MONGODB_URI`, `JWT_SECRET`, `PORT`, `NODE_ENV`, `CORS_ORIGIN`, `GEMINI_API_KEY`, `CULQI_SECRET_KEY` y las de correo (`BREVO_API_KEY`, `RESEND_API_KEY`). Para empezar basta con `JWT_SECRET`; el OCR y los pagos necesitan sus claves.

> ⚠️ `.env.example` trae `NODE_ENV=production` (es la plantilla de despliegue). **En local cámbialo a `NODE_ENV=development`**; en modo producción exige un `JWT_SECRET` de 32 caracteres o más y no usa la base temporal.

**Sin base de datos en la nube** (los datos se pierden al apagar):

```bash
node scripts/dev-memoria.js
```

### 2. Frontend (puerto 3000)

Crea `frontend/.env.local` con la línea `REACT_APP_API_URL=http://localhost:5000` (ver `frontend/.env.example`) y ejecuta:

```bash
cd frontend
npm install
npm start                 # http://localhost:3000
```

### 3. App móvil

Consulta [`mobile/README.md`](mobile/README.md). La dirección del servidor de la app está en `mobile/src/config/env.js` (hoy apunta al backend publicado).

## 🧪 Pruebas

| Comando | Qué ejecuta | Pruebas |
|---|---|:---:|
| `npm test` (en `backend/`) | Unitarias y de API con Jest | 241 |
| `npm run test:integration` (en `backend/`) | Integración y aceptación con **MongoDB real en memoria** | 33 |
| `npm test` (en `frontend/`) | Componentes y servicios con React Testing Library | 111 |
| `npm test` (en la raíz) | Backend + frontend | — |

*Total verificado el 02/12/2026: **385 pruebas, 0 fallos**.* El CI de GitHub repite estas pruebas en cada cambio y además corre `npm audit` sobre las dependencias de producción, que bloquea si encuentra vulnerabilidades altas.

Los cobros con Culqi se simulan en las pruebas; no se hacen pagos reales. La guía completa está en [`documentacion/05-pruebas/`](documentacion/05-pruebas/tests_README.md).

## 🛡️ Seguridad y privacidad

| Área | Medida |
|---|---|
| **Sesión** | JWT; contraseñas con bcrypt; verificación en dos pasos (TOTP) con códigos de recuperación |
| **Control de acceso** | Cada consulta financiera exige sesión y comprueba que el dato pertenezca al usuario (protección contra IDOR); rutas de administración con rol propio |
| **Entradas** | Validación de `body`, `query` y `params` con Zod; protección contra inyección NoSQL y contaminación de prototipos |
| **Abuso** | Límite de intentos en inicio de sesión, recuperación de contraseña y códigos de segundo factor |
| **Cabeceras y CORS** | Helmet y lista de orígenes permitidos |
| **Registros** | Contraseñas, tokens y códigos se ocultan (`[REDACTED]`) antes de escribir en los logs |
| **Secretos** | Un detector se ejecuta en cada commit y push y bloquea claves, archivos `.env` y llaves |
| **Dependencias** | `npm audit` bloqueante en el CI |
| **Privacidad** | Consentimiento expreso (Ley 29733); la imagen del OCR no sale a un tercero sin aceptación previa |

Los informes y sus hallazgos están en [`documentacion/04-seguridad-y-legal/`](documentacion/04-seguridad-y-legal/AUDITORIA_SEGURIDAD.md).

## 🚢 Despliegue

- **Backend:** Render. **Frontend:** Vercel (`vercel.json`).
- **CI:** GitHub Actions (`.github/workflows/ci.yml`): auditoría, pruebas y cobertura del backend, el frontend y el SDK.
- Guías paso a paso en [`documentacion/03-despliegue-y-operacion/`](documentacion/03-despliegue-y-operacion/MANUAL_DESPLIEGUE.md).

## 📚 Documentación

Cada carpeta del sistema tiene un README corto. El detalle completo está en [`documentacion/`](documentacion/README.md), ordenado en capas:

1. **Producto:** requerimientos y casos de uso
2. **Arquitectura:** estructura, modelo de datos y diagramas
3. **Despliegue y operación:** manuales
4. **Seguridad y legal:** auditorías y cumplimiento de la Ley 29733
5. **Pruebas:** planes, guías y evidencias
6. **Negocio:** monetización y costos
7. **Gestión:** planes de iteración y trazabilidad

## 👥 Autores

Sebastian Arce Bracamonte y Brant Chata Choque.

## 📄 Licencia

Aún no se ha definido una licencia para este repositorio.
