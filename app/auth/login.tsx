import { Link, router } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AuthFormShell } from "@/components/AuthFormShell";
import { FormInput } from "@/components/FormInput";
import { useAuth } from "@/hooks/useAuth";
import { colors } from "@/styles/theme";

export default function LoginScreen() {
  const auth = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function submit() {
    try {
      setMessage("");
      await auth.signIn(email, password);
      router.replace(auth.role === "pet_owner" ? "/owner" : "/clinic");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo iniciar sesión.");
    }
  }

  return (
    <AuthFormShell
      title="Iniciar sesión"
      subtitle={auth.isConfigured ? "Accede con correo y contraseña." : "Supabase no está configurado; la app sigue en modo demo local."}
      footer={<Link href={"/auth/register" as never} style={{ color: colors.greenDark, fontWeight: "900" }}>Crear cuenta</Link>}
    >
      <FormInput label="Correo" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <FormInput label="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
      {message ? <Text style={{ color: colors.red, fontWeight: "800" }}>{message}</Text> : null}
      <AppButton title="Entrar" icon="log-in-outline" onPress={submit} />
      <Link href={"/auth/forgot-password" as never} style={{ color: colors.slateMuted }}>Olvidé mi contraseña</Link>
    </AuthFormShell>
  );
}
