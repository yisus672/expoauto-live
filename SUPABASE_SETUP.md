# Configuración de administrador con Supabase

1. En Supabase, abre **Authentication → Providers → Email** y habilita Email.
2. Crea el usuario administrador en **Authentication → Users → Add user** con `jesushernandezh152@gmail.com` y una contraseña segura. Si está habilitada la confirmación por correo, confirma al usuario antes de usarlo.
3. Si confirmas manualmente el usuario, puedes desactivar **Confirm email** para este usuario/proyecto; no es necesario enviar códigos OTP.
4. Ejecuta `supabase-admin.sql` en **SQL Editor**.
5. En **Authentication → URL Configuration**, agrega la URL final de GitHub Pages a **Redirect URLs** (por ejemplo `https://yisus672.github.io/expoauto-live/`).
6. Para este inicio de sesión no necesitas configurar envío de códigos por correo. Conserva cualquier configuración SMTP solo si otras funciones del proyecto la utilizan.

La clave publicable puede estar en el navegador. Nunca publiques `service_role`, claves privadas de SMTP ni secretos.

Esta integración protege el acceso a la interfaz mediante Supabase. Las reglas RLS deben aplicarse a cada tabla que contenga datos administrativos; ocultar botones por JavaScript no sustituye RLS.
