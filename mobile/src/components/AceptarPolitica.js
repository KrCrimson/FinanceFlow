/**
 * ═══ FinanceFlow · Trazabilidad ═══
 * Archivo .........: mobile/src/components/AceptarPolitica.js
 * Capa / módulo ...: Prototipo móvil · Fuera del alcance de esta versión (SRS III.4)
 * Función .........: Casillas de consentimiento y pantalla que pide aceptar la versión vigente de la política.
 * Depende de ......: mobile/src/config/env.js
 *                    mobile/src/services/api.js
 * Lo usan .........: mobile/App.js
 *                    mobile/src/screens/RegisterScreen.js
 * Autores .........: Grupo G03 – Sebastian Arce Bracamonte, Brant Antony Chata Choque
 * ════════════════════════════════════════════════════════════
 */
import React, { useState } from "react";
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { aceptarPolitica } from "../services/api";
import { WEB_URL } from "../config/env";

function Casilla({ marcada, onCambiar, children }) {
  return (
    <TouchableOpacity
      style={styles.casilla}
      onPress={() => onCambiar(!marcada)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: marcada }}
    >
      <Text style={styles.marca}>{marcada ? "☑" : "☐"}</Text>
      <Text style={styles.texto}>{children}</Text>
    </TouchableOpacity>
  );
}

const Enlace = ({ ruta, children }) => (
  <Text style={styles.enlace} onPress={() => Linking.openURL(`${WEB_URL}/${ruta}`)}>
    {children}
  </Text>
);

// Ley 29733: consentimiento expreso; los ingresos son dato sensible y van en una casilla aparte
export function CasillasPolitica({ politica, onPolitica, sensibles, onSensibles }) {
  return (
    <View>
      <Casilla marcada={politica} onCambiar={onPolitica}>
        He leído y acepto la <Enlace ruta="privacidad">Política de Privacidad</Enlace> y los{" "}
        <Enlace ruta="terminos">Términos y Condiciones</Enlace>, y autorizo el tratamiento de mis datos personales.
      </Casilla>
      <Casilla marcada={sensibles} onCambiar={onSensibles}>
        Autorizo el tratamiento de mis ingresos económicos, que la Ley N° 29733 considera datos sensibles.
      </Casilla>
    </View>
  );
}

export default function AceptarPolitica({ onAceptada, onLogout, onIrAPerfil }) {
  const [politica, setPolitica] = useState(false);
  const [sensibles, setSensibles] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const listo = politica && sensibles && !enviando;

  const handleAceptar = async () => {
    try {
      setEnviando(true);
      setError("");
      await aceptarPolitica();
      onAceptada();
    } catch (err) {
      setError(err.message || "No se pudo guardar tu aceptación.");
      setEnviando(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.pantalla}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Antes de continuar</Text>
        <Text style={[styles.texto, styles.intro]}>
          Actualizamos nuestra Política de Privacidad y nuestros Términos. Necesitamos tu aceptación para que sigas usando FinanceFlow.
        </Text>
        <CasillasPolitica politica={politica} onPolitica={setPolitica} sensibles={sensibles} onSensibles={setSensibles} />
        {!!error && <Text style={styles.error}>{error}</Text>}
        <TouchableOpacity style={[styles.boton, !listo && { opacity: 0.5 }]} onPress={handleAceptar} disabled={!listo}>
          <Text style={styles.botonTexto}>{enviando ? "Guardando..." : "Aceptar y continuar"}</Text>
        </TouchableOpacity>
        <Text style={styles.pie}>
          ¿No estás de acuerdo? Puedes <Text style={styles.enlace} onPress={onLogout}>cerrar sesión</Text> o eliminar tu cuenta desde{" "}
          <Text style={styles.enlace} onPress={onIrAPerfil}>tu perfil</Text>.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flexGrow: 1, justifyContent: "center", padding: 20 },
  tarjeta: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 20 },
  titulo: { fontSize: 20, fontWeight: "bold", color: "#1F2937", marginBottom: 8 },
  intro: { flex: 0, marginBottom: 16 },
  casilla: { flexDirection: "row", alignItems: "flex-start", marginBottom: 12 },
  marca: { fontSize: 20, marginRight: 8, color: "#1F2937" },
  texto: { flex: 1, fontSize: 13, color: "#374151" },
  enlace: { textDecorationLine: "underline" },
  error: { fontSize: 13, color: "#DC2626", marginBottom: 8 },
  boton: { backgroundColor: "#34D399", paddingVertical: 14, borderRadius: 8, alignItems: "center", marginTop: 4 },
  botonTexto: { fontSize: 16, fontWeight: "bold", color: "#064E3B" },
  pie: { fontSize: 12, color: "#6B7280", textAlign: "center", marginTop: 16 },
});
