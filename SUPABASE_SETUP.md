# Configuración de administrador con Supabase

1. En Supabase, abre **Authentication → Providers → Email** y habilita Email.
2. Desactiva **Confirm email** si quieres OTP por correo; para este proyecto usa un usuario existente y `shouldCreateUser: false`.
3. Crea el usuario administrador en **Authentication → Users → Add user** con `jesushernandezh152@gmail.com`.
4. Ejecuta `supabase-admin.sql` en **SQL Editor**.
5. En **Authentication → URL Configuration**, agrega la URL final de GitHub Pages a **Redirect URLs** (por ejemplo `https://yisus672.github.io/expoauto-live/`).
6. Configura el proveedor de correo de Supabase o el SMTP propio. Los límites y disponibilidad del plan gratuito pueden cambiar.

La clave publicable puede estar en el navegador. Nunca publiques `service_role`, claves privadas de SMTP ni secretos.

Esta integración protege el acceso a la interfaz mediante Supabase. Las reglas RLS deben aplicarse a cada tabla que contenga datos administrativos; ocultar botones por JavaScript no sustituye RLS.
