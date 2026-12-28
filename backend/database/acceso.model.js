/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: backend/database/acceso.model.js
 * Capa / módulo ...: Backend · Base de datos (modelos)
 * Función .........: Registro de accesos: inicios y cierres de sesión e intentos fallidos. Se borra solo a los 2 años.
 * Casos de uso ....: CU-02 Iniciar sesión
 *                    CU-13 Cerrar sesión
 * Lo usan .........: backend/services/usuarios.service.js
 * Pruebas .........: backend/integration/flujo-completo.itest.js
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
const mongoose = require('mongoose');

const accesoSchema = new mongoose.Schema({
  // Solo el identificador, sin correo ni IP. Se conserva aunque la cuenta se elimine (DS 016-2024-JUS, art. 46):
  // al no existir ya el usuario, no permite saber de quién era. Por eso no lleva ref a Usuario.
  usuarioId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
  evento: { type: String, enum: ['inicio', 'fallo', 'cierre'], required: true },
  fecha: { type: Date, default: Date.now, expires: 731 * 24 * 60 * 60 },
}, { versionKey: false });

module.exports = mongoose.model('Acceso', accesoSchema);
