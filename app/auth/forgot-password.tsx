import { Text } from "react-native";
import { AuthFormShell } from "@/components/AuthFormShell";
import { colors } from "@/styles/theme";

export default function ForgotPasswordScreen() {
  return (
    <AuthFormShell title="Recuperar contraseña" subtitle="Flujo listo para conectar plantillas de correo de Supabase Auth.">
      <Text style={{ color: colors.slateMuted, lineHeight: 22 }}>
        Próximo paso: llamar `supabase.auth.resetPasswordForEmail(email)` con una URL de redirección configurada para web, iOS y Android.
      </Text>
    </AuthFormShell>
  );
}
