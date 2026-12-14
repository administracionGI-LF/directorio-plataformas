# Directorio de Plataformas

Directorio interno para encontrar los dashboards/plataformas de **Chifa Lung
Fung** y **Golden Palace**, agrupados por marca, con el link y la contraseña
de acceso de cada uno guardados ahí mismo (oculta por defecto, se revela con
el ícono del ojo).

## Qué cambió en esta versión

- **Sin Supabase.** Los datos (la lista de cards) ahora se guardan en
  **Upstash Redis**, conectado directo desde Vercel — nada de tablas, SQL,
  ni claves que copiar a mano. Al conectarlo, Vercel carga las variables de
  entorno solo.
- **Solo 2 usuarios fijos**, configurados como variables de entorno (no en
  una base de datos): `administrador` / `usuario`. Ya no hay pantalla para
  crear usuarios nuevos — si en algún momento querés cambiar una contraseña,
  se hace actualizando esa variable en Vercel, no desde la app.
- **Diseño nuevo**, con íconos de ambas marcas flotando de fondo, sutiles,
  en los colores corporativos.

## 1. Conectar Upstash Redis (reemplaza a Supabase)

1. En **vercel.com**, entrá al proyecto → pestaña **Storage** (o
   **Marketplace**, según cómo lo muestre tu cuenta).
2. Buscá **Upstash** → **Redis** (o "Redis Compatible Database") → **Create**.
   Plan gratis alcanza de sobra para esto.
3. Conectalo a este proyecto. Vercel agrega automáticamente las variables
   `KV_REST_API_URL` y `KV_REST_API_TOKEN` — no hay que copiar nada.

## 2. Variables de entorno

En **Project Settings → Environment Variables**, agregá estas 3 (las de
Redis ya quedaron del paso anterior):

| Variable | Valor |
|---|---|
| `ADMIN_PASSWORD` | `70608093` (o la que prefieras) |
| `VIEWER_PASSWORD` | `administracion` (o la que prefieras) |
| `SESSION_SECRET` | una cadena larga random, ej. generada con `openssl rand -base64 32` |

Los usuarios son `administrador` y `usuario` por defecto. Si alguna vez
querés cambiar esos nombres (no solo las contraseñas), agregá también
`ADMIN_USERNAME` / `VIEWER_USERNAME`.

## 3. Subir este código

Como es un cambio grande (se fue Supabase, se sacó la pantalla de usuarios,
cambió el diseño), lo más simple es reemplazar todo de una, no archivo por
archivo:

1. En tu repositorio de GitHub, seleccioná todos los archivos y carpetas
   existentes y eliminalos (un commit de "borrar todo").
2. Arrastrá el contenido de esta carpeta (todo lo que está acá adentro,
   no la carpeta en sí) a la zona de "upload files" de GitHub.
3. Commit changes.

Vercel va a redeployar solo con el código nuevo.

## 4. Probar

Entrá a tu URL de Vercel:
- `administrador` / la contraseña que pusiste en `ADMIN_PASSWORD` → ve
  "Configuración" y puede editar las cards.
- `usuario` / la contraseña que pusiste en `VIEWER_PASSWORD` → solo ve el
  directorio.

Actualizá un link o contraseña desde Configuración, abrí la página en otro
dispositivo o navegador — tiene que verse igual al toque, porque ahora vive
en Redis, no en el navegador.

## Supabase

Ya no se usa. Podés borrar ese proyecto en supabase.com cuando quieras —
nada en esta app lo necesita.

## Desarrollo local

```bash
npm install
npm run dev
```

Necesitás un archivo `.env.local` con las mismas variables de
`.env.example` (para Redis en local, lo más simple es crear igual una base
Upstash gratis y usar esas credenciales).
