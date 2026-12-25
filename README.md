# La senda del norte

Juego web para móvil, sin dependencias ni compilación.

- `index.html`: historia inicial (los textos están en `js/textos-lore.js`)
- `juego.html`: tablero y dados
- `css/`, `js/`: estilos y lógica
- `versiones/`: copias de seguridad

## Subir a GitHub
Crea un repositorio vacío y, dentro de esta carpeta:

    git init -b main
    git add .
    git commit -m "Primera versión"
    git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
    git push -u origin main

## GitHub Pages
Settings → Pages → Deploy from a branch → `main` / `(root)`.

## Dominio de Cloudflare
1. En GitHub: Settings → Pages → Custom domain, escribe tu dominio.
2. En Cloudflare → DNS, crea (en modo "DNS only"):
   - 4 registros A en `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - 1 CNAME `www` → `TU_USUARIO.github.io`
3. Cuando GitHub lo permita, activa "Enforce HTTPS".

Iconos: game-icons.net (CC BY 3.0).
