import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AuthGate, AuthProvider } from "@/hooks/useAuth";
import { AppStateProvider } from "@/lib/AppState";
import { colors } from "@/styles/theme";

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppStateProvider>
        <AuthGate>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: colors.white },
              headerTintColor: colors.slate,
              headerTitleStyle: { fontWeight: "900" },
              contentStyle: { backgroundColor: colors.gray }
            }}
          >
            <Stack.Screen name="index" options={{ title: "VetLink MX" }} />
            <Stack.Screen name="auth/login" options={{ title: "Iniciar sesión" }} />
            <Stack.Screen name="auth/register" options={{ title: "Crear cuenta" }} />
            <Stack.Screen name="auth/forgot-password" options={{ title: "Recuperar contraseña" }} />
            <Stack.Screen name="onboarding" options={{ title: "Bienvenida" }} />
            <Stack.Screen name="onboarding/role" options={{ title: "Elegir rol" }} />
            <Stack.Screen name="owner/index" options={{ title: "Tutor" }} />
            <Stack.Screen name="owner/profile/index" options={{ title: "Perfil del tutor" }} />
            <Stack.Screen name="owner/edit-profile/index" options={{ title: "Editar perfil" }} />
            <Stack.Screen name="owner/clinics/index" options={{ title: "Directorio de clínicas" }} />
            <Stack.Screen name="owner/messages/index" options={{ title: "Mensajes" }} />
            <Stack.Screen name="owner/messages/[threadId]" options={{ title: "Conversación" }} />
            <Stack.Screen name="owner/pets/index" options={{ title: "Mis animales" }} />
            <Stack.Screen name="owner/pets/[id]" options={{ title: "Expediente" }} />
            <Stack.Screen name="owner/add-pet" options={{ title: "Agregar animal" }} />
            <Stack.Screen name="owner/edit-pet" options={{ title: "Editar animal" }} />
            <Stack.Screen name="owner/share-petpass" options={{ title: "Compartir PetPass" }} />
            <Stack.Screen name="owner/ai-pre-report" options={{ title: "Pre-reporte IA" }} />
            <Stack.Screen name="clinic/index" options={{ title: "Clínica" }} />
            <Stack.Screen name="clinic/profile/index" options={{ title: "Perfil de clínica" }} />
            <Stack.Screen name="clinic/services/index" options={{ title: "Servicios" }} />
            <Stack.Screen name="clinic/feedback/index" options={{ title: "Opiniones" }} />
            <Stack.Screen name="clinic/connections/index" options={{ title: "Conexiones" }} />
            <Stack.Screen name="clinic/messages/index" options={{ title: "Mensajes" }} />
            <Stack.Screen name="clinic/messages/[threadId]" options={{ title: "Conversación" }} />
            <Stack.Screen name="clinic/patients/index" options={{ title: "Pacientes" }} />
            <Stack.Screen name="clinic/patients/[id]" options={{ title: "Paciente" }} />
            <Stack.Screen name="clinic/import-petpass" options={{ title: "Importar PetPass" }} />
            <Stack.Screen name="clinic/visit" options={{ title: "Visita clínica" }} />
            <Stack.Screen name="clinic/vaccines" options={{ title: "Vacunas" }} />
            <Stack.Screen name="clinic/ai-reports" options={{ title: "Reportes IA" }} />
            <Stack.Screen name="settings" options={{ title: "Configuración" }} />
          </Stack>
        </AuthGate>
      </AppStateProvider>
    </AuthProvider>
  );
}
