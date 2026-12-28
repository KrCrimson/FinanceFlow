/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: mobile/src/components/MisDatosMobileSection.js
 * Capa / módulo ...: Prototipo móvil · Fuera del alcance de esta versión (SRS III.4)
 * Función .........: Perfil: exportar los datos propios y autorizar o retirar el envío de comprobantes a Google.
 * Casos de uso ....: CU-12 Gestionar información de perfil
 * Depende de ......: mobile/src/services/api.js
 * Lo usan .........: mobile/src/screens/ProfileScreen.js
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import React, { useEffect, useState } from "react";
import { Alert, Linking, Share, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { acceptOcrConsent, exportarDatos, fetchMe, revokeOcrConsent } from "../services/api";
import { WEB_URL } from "../config/env";

// Android no admite compartir textos muy grandes: a partir de aquí se descarga desde la web.
const MAXIMO_COMPARTIR = 150000;

export default function MisDatosMobileSection() {
  const [ocr, setOcr] = useState(null); // null = aún no se sabe
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    fetchMe().then((yo) => setOcr(Boolean(yo.ocrAutorizado))).catch(() => {});
  }, []);

  const ejecutar = async (accion) => {
    try {
      setOcupado(true);
      await accion();
    } catch (err) {
      Alert.alert("No se pudo completar", err.message || "Intenta de nuevo.");
    } finally {
      setOcupado(false);
    }
  };

  const descargar = () =>
    ejecutar(async () => {
      const texto = JSON.stringify(await exportarDatos(), null, 2);
      if (texto.length > MAXIMO_COMPARTIR) {
        Alert.alert("Tienes muchos datos", "Descárgalos desde tu perfil en la web.", [
          { text: "Cancelar", style: "cancel" },
          { text: "Abrir la web", onPress: () => Linking.openURL(`${WEB_URL}/perfil`) },
        ]);
        return;
      }
      await Share.share({ title: "mis-datos-financeflow.json", message: texto });
    });

  const cambiarOcr = () =>
    ejecutar(async () => {
      await (ocr ? revokeOcrConsent() : acceptOcrConsent());
      setOcr(!ocr);
    });

  return (
    <View style={styles.tarjeta}>
      <Text style={styles.titulo}>🛡️ Mis datos y permisos</Text>
      <Text style={styles.texto}>Obtén una copia de tu cuenta, movimientos, cierres, recordatorios y accesos.</Text>
      <TouchableOpacity style={[styles.boton, ocupado && styles.apagado]} onPress={descargar} disabled={ocupado}>
        <Text style={styles.botonTexto}>Exportar mis datos</Text>
      </TouchableOpacity>
      {ocr !== null && (
        <>
          <Text style={[styles.texto, styles.separado]}>
            Escanear comprobantes: {ocr ? "autorizado" : "no autorizado"}. Al escanear, la imagen se envía a Google (Estados Unidos) para leer el monto y los datos.
          </Text>
          <TouchableOpacity style={[styles.boton, ocupado && styles.apagado]} onPress={cambiarOcr} disabled={ocupado}>
            <Text style={styles.botonTexto}>{ocr ? "Retirar permiso" : "Autorizar"}</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, marginTop: 12, borderWidth: 1, borderColor: "#E5E7EB" },
  titulo: { fontSize: 16, fontWeight: "bold", color: "#1F2937", marginBottom: 8 },
  texto: { fontSize: 13, color: "#4B5563", marginBottom: 8 },
  separado: { marginTop: 14 },
  boton: { backgroundColor: "#F3F4F6", borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 12, paddingVertical: 10, alignItems: "center" },
  apagado: { opacity: 0.5 },
  botonTexto: { color: "#374151", fontWeight: "bold", fontSize: 13 },
});
