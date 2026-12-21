# Carpeta de recursos

- `images/`: imágenes propias de eventos, galería y demás contenido visual.
- `videos/`: videos locales de la galería.
- `audio/fondo.wav`: marcador silencioso temporal para el audio ambiental.

## Audio de fondo

Reemplaza `assets/audio/fondo.wav` por tu música o audio ambiental. Si usas otro
nombre o formato, cambia la ruta `src` del elemento `<audio id="backgroundAudio">`
en `index.html`.

Los navegadores suelen bloquear el inicio automático con sonido. `script.js`
intenta reproducirlo al cargar y también al primer clic o tecla si el navegador
lo bloqueó.
