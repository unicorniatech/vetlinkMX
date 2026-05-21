import { Link, router } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AuthFormShell } from "@/components/AuthFormShell";
import { FormInput } from "@/components/FormInput";
import { useAuth } from "@/hooks/useAuth";
import { colors } from "@/styles/theme";

export default function RegisterScreen() {
  const auth = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function submit() {
    try {
      setMessage("");
      await auth.signUp(email, password, fullName);
      router.replace("/onboarding/role" as never);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo crear la cuenta.");
    }
  }

  return (
    <AuthFormShell
      title="Crear cuenta"
      subtitle={auth.isConfigured ? "Regístrate para sincronizar tus expedientes." : "Configura Supabase para activar registro real."}
      footer={<Link href={"/auth/login" as never} style={{ color: colors.greenDark, fontWeight: "900" }}>Ya tengo cuenta</Link>}
    >
      <FormInput label="Nombre completo" value={fullName} onChangeText={setFullName} />
      <FormInput label="Correo" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <FormInput label="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
      {message ? <Text style={{ color: colors.red, fontWeight: "800" }}>{message}</Text> : null}
      <AppButton title="Crear cuenta" icon="person-add-outline" onPress={submit} />
    </AuthFormShell>
  );
}
