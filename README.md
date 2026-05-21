# VetLink MX

VetLink MX es un MVP multiplataforma para expedientes veterinarios compartidos entre tutores y clinicas veterinarias. Esta construido con Expo, React Native, TypeScript, Expo Router, Supabase y una integracion segura de Gemini mediante ruta serverless.

## Variables de entorno

Copia `.env.example` a `.env` para desarrollo local:

```bash
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
GEMINI_API_KEY=
```

`GEMINI_API_KEY` es solo de servidor. No debe exponerse con prefijo `EXPO_PUBLIC_` ni usarse directamente desde el cliente Expo.

## Ejecutar

```bash
npm install
npx expo start
```

Atajos:

```bash
npm run web
npm run ios
npm run android
npm run typecheck
```

Para probar en web local:

```bash
npm run web -- --port 8081
```

## Mejoras recientes

- Perfil completo de tutor con CRUD local/Supabase, avatar, contacto de emergencia, clinica preferida, clinicas conectadas y mascotas asociadas.
- Flujo de camara/galeria para soporte diagnostico con `expo-image-picker`, vista previa y envio a IA.
- Upload service para fotos de mascota, imagenes diagnosticas, radiografias, resultados de laboratorio, progreso de tratamiento, logos, avatares y adjuntos de chat.
- Tablas y politicas para `pet_owner_profiles`, `medical_files`, `conversation_threads` y `messages`.
- Mensajeria tutor-clinica con hilos, burbujas, compositor y adjuntos.
- Gemini recibe sintomas, imagen, historial relevante, medicamentos, alergias y vacunas recientes, y devuelve JSON estructurado sin diagnostico final.

## Supabase

1. Crea un proyecto en Supabase.
2. Ejecuta `supabase/schema.sql` en SQL Editor.
3. Crea estos buckets de Storage:
   - `pet-photos` publico
   - `clinic-logos` publico
   - `owner-avatars` publico
   - `medical-files` privado
   - `diagnostic-images` privado
   - `radiographs` privado
   - `lab-results` privado
   - `treatment-progress` privado
   - `chat-attachments` privado
4. Configura `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`.

Tablas incluidas:

`profiles`, `pet_owner_profiles`, `clinics`, `clinic_services`, `clinic_feedback`, `veterinarians`, `pets`, `pet_photos`, `medical_records`, `medical_files`, `vaccines`, `ai_reports`, `petpass_shares`, `clinic_connections`, `conversation_threads`, `messages`.

RLS incluido:

- tutores gestionan su perfil, mascotas, archivos, reportes IA y mensajes propios;
- clinicas acceden a pacientes y archivos solo con conexion aceptada;
- mensajes solo son visibles para participantes conectados;
- imagenes diagnosticas, radiografias, laboratorio y adjuntos son privados;
- datos declarados por tutor permanecen `owner_declared` hasta validacion veterinaria.

## Camara y permisos

El flujo de IA usa `expo-image-picker` para:

- tomar foto con camara;
- elegir foto desde galeria;
- previsualizar antes de enviar;
- subir la imagen al bucket `diagnostic-images`;
- asociar la imagen con `medical_files` y `ai_reports`.

En Expo Go, iOS y Android pediran permisos de camara/galeria al usar el flujo. Para builds nativos, revisa `app.json` si necesitas textos de permisos personalizados.

## Gemini

El cliente llama `services/geminiService.ts`, que usa `/api/gemini-pet-report`. La ruta `api/gemini-pet-report.ts` lee `GEMINI_API_KEY` solo del entorno del servidor y llama Gemini.

Salida esperada:

```json
{
  "summary": "",
  "visibleObservations": [],
  "possibleConcerns": [],
  "urgencyLevel": "emergency | priority | recommended_visit | home_monitoring",
  "redFlags": [],
  "questionsForVet": [],
  "recommendedNextStep": "",
  "homeCareWarning": "",
  "disclaimer": "AI support only. Final diagnosis and treatment must be performed by a licensed veterinarian."
}
```

Reglas:

- la IA nunca da diagnostico final;
- la IA nunca prescribe medicamentos;
- signos graves recomiendan atencion veterinaria inmediata;
- si la ruta serverless no esta disponible, el servicio cae al motor local mock para mantener el MVP funcionando.

## Mensajeria

Pantallas:

- Tutor: `/owner/messages`, `/owner/messages/[threadId]`
- Clinica: `/clinic/messages`, `/clinic/messages/[threadId]`

El MVP permite listar conversaciones, abrir hilos, enviar mensajes y adjuntar archivos. Supabase Realtime queda como siguiente paso; por ahora se usa fetch/refresh normal.

## Pantallas

- Auth: `/auth/login`, `/auth/register`, `/auth/forgot-password`.
- Onboarding: `/onboarding/role`.
- Tutor: `/owner`, `/owner/profile`, `/owner/edit-profile`, `/owner/clinics`, `/owner/add-pet`, `/owner/edit-pet`, `/owner/pets/[id]`, `/owner/share-petpass`, `/owner/ai-pre-report`, `/owner/messages`.
- Clinica: `/clinic`, `/clinic/profile`, `/clinic/services`, `/clinic/feedback`, `/clinic/connections`, `/clinic/patients`, `/clinic/import-petpass`, `/clinic/visit`, `/clinic/vaccines`, `/clinic/ai-reports`, `/clinic/messages`.

## Probar CRUD

1. Entra a `/owner/pets` y abre una mascota.
2. Edita datos desde la ficha o agrega una mascota desde `/owner/add-pet`.
3. En la ficha, usa las secciones de expediente para crear, editar, eliminar y verificar registros locales.
4. En clinica, entra a `/clinic/patients`, abre un paciente y valida registros declarados por tutor.
5. En `/owner/ai-pre-report`, selecciona mascota, sintomas y foto; genera un reporte y guardalo.
6. En `/owner/messages` o `/clinic/messages`, abre un hilo demo o Supabase y envia un mensaje.

## Vercel Web

Este repo incluye `vercel.json` con:

```json
{
  "buildCommand": "npx expo export --platform web",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/api/(.*)", "destination": "/api/$1" }]
}
```

En Vercel Project Settings agrega:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `GEMINI_API_KEY`

## Limitaciones conocidas

- No hay autenticacion social.
- La mensajeria no usa Realtime todavia.
- Los buckets privados requieren signed URLs para previsualizaciones avanzadas en produccion.
- La toma de foto depende de permisos del dispositivo y del soporte del navegador.
- PetPass QR/NFC conserva placeholders visuales donde no hay hardware o escaner real.

## Siguientes pasos

- Agregar Supabase Realtime para conversaciones y contadores de no leidos.
- Crear signed URLs para archivos privados y previews temporales.
- Mover la ruta Gemini a Supabase Edge Functions si se prefiere centralizar backend en Supabase.
- Agregar push notifications para recordatorios, mensajes y solicitudes de foto.
- Endurecer auditoria clinica para cambios de verificacion y notas internas.

## Reglas de producto

- La IA nunca emite diagnostico final.
- La IA solo apoya orientacion inicial, triage y documentacion.
- Los datos declarados por el tutor no son verificados por clinica hasta validacion veterinaria.
- La clinica tiene autoridad final sobre diagnostico, tratamiento y verificacion.
- El modelo soporta multiples especies desde el primer dia.

## Modo demo

Si faltan variables de Supabase, la app conserva flujos locales con AsyncStorage y datos mock para desarrollo visual.
