# Guía de estudio · ANDE · Cargos operativos 2026

Guía para el concurso de **Operador de Estaciones y Subestaciones IV** y **Electricista de Distribución IV** (Alto Paraná). Se publica con GitHub Pages.

Tiene teoría (técnica y guaraní), ejercicios con respuesta, simulacros con más de 360 preguntas de opción múltiple y cálculos con números al azar, y el seguimiento del avance.

## Dónde se guarda el avance

- **Con cuenta**: la estudiante entra una vez por equipo con usuario y contraseña. El avance queda en `progreso.json` de un **repositorio privado** de GitHub y se sincroniza solo entre el iPhone, el iPad y la PC.
- **Sin cuenta**: el avance queda solo en el navegador de ese equipo.
- **En la PC sin internet**: `Abrir guia.bat` levanta `servidor.py` y guarda en `progreso.json` de esta carpeta.

## Cómo configurar la cuenta (una sola vez)

1. En GitHub, crear un repositorio **privado** vacío (por ejemplo `progreso-guia-op`).
2. Crear un **token fino** (Settings → Developer settings → Personal access tokens → Fine-grained tokens):
   - Repository access: **Only select repositories** → solo el repositorio privado.
   - Permissions → Repository permissions → **Contents: Read and write**.
   - Expiration: 1 año.
3. Abrir la guía publicada en `#/configurar`, completar el formulario y tocar **Probar y generar**. Se descarga `acceso.js`.
4. Reemplazar `datos/acceso.js` por el descargado y publicar de nuevo.

`acceso.js` solo contiene el token **cifrado** (AES-256-GCM, clave derivada con PBKDF2-SHA256 de 600.000 vueltas a partir del usuario y la contraseña). Sin la contraseña no sirve. Usá una contraseña de 10 caracteres o más que no se use en otro lado.

Si el token vence o se revoca, la guía avisa: se crea uno nuevo y se repite el paso 3.

## Actualizar la fecha de la prueba

En `datos/concurso.js`, poner la fecha en `prueba.fecha` (por ejemplo `"2027-02-14T08:00:00-03:00"`) y el texto en `prueba.texto`. Subir el número `?v=` de los scripts en `index.html` para que los celulares no usen la versión vieja.
