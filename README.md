# Gecp Solutions · Página web

Landing page estática (HTML + CSS + JS, sin dependencias). Lista para GitHub Pages.

## Estructura

```
index.html      Contenido en español (organizado por secciones numeradas)
css/style.css   Estilos, en el mismo orden que las secciones del HTML
js/main.js      Enlaces de contacto, traducción al inglés y menú móvil
favicon.svg     Icono de la pestaña
```

## Idiomas

- El español está en `index.html`. El inglés está en `js/main.js` (objeto `EN`).
- Cada texto traducible tiene `data-i18n="clave"` en el HTML y la misma clave en `EN`.
- Al cambiar un texto en español, actualiza también su versión en inglés.
- Enlace directo en inglés: `https://tu-dominio.com/?lang=en`

## Pendientes antes de publicar

- [ ] `js/main.js` → `CONFIG.calendly` (enlace de Calendly)
- [ ] `js/main.js` → `CONFIG.whatsapp` (número con indicativo, ej. `573001234567`)
- [ ] Sección **Clientes** (`index.html` #8 y claves `cl.*` en `js/main.js`): reemplazar los `[corchetes]`
- [ ] Dominio: descomentar `og:url` y `og:image` en `index.html` y crear `img/og-image.png` (1200×630)
- [ ] Dominio en GitHub Pages: Settings → Pages → Custom domain (crea el archivo `CNAME`)

## Ver en local

Abre `index.html` en el navegador, o ejecuta `python3 -m http.server` y entra a http://localhost:8000
