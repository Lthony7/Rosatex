# Rosatex - Taller de Costura

Página web institucional para el taller de costura, desarrollado con HTML5, CSS3 y JavaScript Vanilla. Hospedado en GitHub Pages.

## 📋 Descripción

Sitio web responsive para un taller de costura que ofrece:
- **Costura general**: arreglos, ajustes y reparaciones
- **Prendas a medida**: pantalones, blusas, shorts, faldas y vestidos
- **Arreglos de temporada**: hilvanes, reducción de tallas y personalización para navidad y fin de año

## 🚀 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Flexbox, Grid, variables CSS, mobile-first
- **JavaScript Vanilla** - Interactividad sin dependencias
- **Font Awesome** - Íconos (CDN)
- **Google Fonts** - Inter para tipografía
- **GitHub Pages** - Hosting gratis y domínio personalizable

## 📱 Responsive Design

La página está diseñada con enfoque "mobile-first", por lo que se adapta correctamente a:
- Dispositivos móviles (teléfonos)
- Tablets
- Escritorio

## 🛠️ Personalización

### Agregar tus imágenes
1. Coloca tus fotos en la carpeta `images/`
2. Actualiza las rutas en `index.html` dentro de la sección de galería

### Cambiar colores
Modifica las variables CSS en `styles/main.css`:
```css
:root {
  --color-primario: tu-color;     /* Color principal (acento) */
  --color-secundario: tu-color;   /* Color secundario (texto/fondo) */
}
```

### Contacto/WhatsApp
Modifica el enlace en `index.html`:
```html
href="https://wa.me/521XXXXXXXXXX?text=Hola,%20interesado%20en%20servicios%20de%20costura"
```

## 📂 Estructura del Proyecto

```
/ (root)
  ├── index.html          /* Página principal */
  ├── styles/
  │   └── main.css        /* Estilos CSS */
  ├── scripts/
  │   └── main.js         /* Interactividad JS */
  └── images/             /* Fotos y recursos */
```

## 🌐 Despliegue en GitHub Pages

1. **Crear repositorio** en GitHub con el nombre `Rosatex` (o el que desees)
2. **Subir archivos**: `git add .`, `git commit -m "init"`, `git push origin main`
3. **Configurar Pages**:
   - Ve a Settings > Pages en tu repositorio de GitHub
   - Source: "Deploy from a branch"
   - Branch: `main` / Folder: `/ (root)`
4. **Tu sitio estará disponible** en `https://tususuario.github.io/Rosatex/`

## 📄 Licencia

Proyecto abierto para uso personal y comercial del taller Rosatex.