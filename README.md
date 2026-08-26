# SantDiet - Landing Page

Landing page para la dietética **SantDiet** — Alimentación saludable y natural.

## 🚀 Inicio rápido

```bash
# Instalar dependencias (solo la primera vez)
npm install

# Levantar servidor en puerto 5173
npm start
# o
npm run dev
```

La página estará disponible en: **http://localhost:5173**

## 📁 Estructura del proyecto

```
├── index.html      # HTML semántico (Hero, Sobre nosotros, Catálogo)
├── styles.css      # Estilos completos (CSS custom properties, responsive, animaciones)
├── script.js       # JS vanilla (Intersection Observer, menú móvil, filtros catálogo)
├── server.js       # Servidor Express simple (puerto 5173)
└── package.json    # Configuración npm + scripts
```

## 🛠️ Tecnologías

- **HTML5** semántico + accesibilidad (ARIA)
- **CSS3** con Custom Properties, Grid/Flexbox, animaciones scroll-reveal
- **JavaScript vanilla** (ES6+) — Intersection Observer, sin dependencias pesadas
- **Express** solo para servir estáticos en desarrollo
- **Google Fonts**: Inter + Playfair Display

## 🎨 Paleta de colores

| Uso | Color | Hex |
|-----|-------|-----|
| Principal | Verde principal | `#4A7C59` |
| Principal hover | Verde claro | `#6B9E78` |
| Secundario/Acento | Rosa | `#E8A0A8` |
| Acento hover | Rosa claro | `#F0B8BF` |
| Fondo suave (secciones) | Rosa muy claro | `#FBEAEC` |
| Fondo principal | Blanco/crema | `#FDFBF7` |
| Blanco puro | Blanco | `#FFFFFF` |
| Texto | Verde oscuro | `#1E3A2B` |
| Texto muted | Verde apagado | `#6B8E7A` |
| Bordes | Gris cálido | `#E8E4E0` |

## 📱 Responsive breakpoints

- **Mobile**: < 768px (menú hamburguesa, grid 1 col)
- **Tablet**: 768px – 1023px (grid 2 cols)
- **Desktop**: ≥ 1024px (grid 4 cols)

## ♿ Accesibilidad

- `prefers-reduced-motion` respetado
- Navegación por teclado completa
- ARIA labels en menú, filtros y controles
- Focus visible en todos los elementos interactivos
- Live region para anuncios de filtrado

## 🔧 Extensibilidad (pendiente)

El catálogo tiene **estructura preparada** para:
- Filtros por categoría funcionales (`data-category` en tarjetas + botones ARIA)
- Carga dinámica de productos desde API/JSON
- Paginación / lazy loading de imágenes

Ver `script.js` → `window.SantDiet.catalog` para API pública.

## 📝 Licencia

Uso interno — SantDiet 2025