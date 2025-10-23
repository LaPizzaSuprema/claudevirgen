# 🌿 Carnívora CDMX - Tienda Online de Plantas Carnívoras

Una tienda online moderna y completamente funcional especializada en plantas carnívoras, construida con React, TypeScript, y Tailwind CSS.

![Carnívora CDMX](https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&h=400&fit=crop)

## ✨ Características

### 🎨 Diseño y UX
- **Diseño moderno y atractivo** con animaciones fluidas usando Framer Motion
- **100% Responsivo** - Funciona perfectamente en mobile, tablet y desktop
- **Paleta de colores natural** - Verde oscuro, terracota y beige
- **Tipografía elegante** - Inter para cuerpo, Playfair Display para títulos
- **Micro-interacciones** en todos los elementos interactivos
- **Custom scrollbar** con colores de la marca

### 🛍️ Funcionalidades E-commerce
- **Catálogo completo** con 8 especies de plantas carnívoras
- **Sistema de filtrado avanzado** por categoría, dificultad y precio
- **Búsqueda en tiempo real**
- **Carrito de compras** con persistencia en localStorage
- **Productos destacados** con badges (Nuevo, Oferta)
- **Galería de imágenes** en páginas de producto
- **Sistema de favoritos**
- **Cálculo automático de envío** (gratis sobre $500)

### 📄 Páginas
1. **Home** - Hero animado, productos destacados, beneficios, testimonios
2. **Catálogo** - Grid de productos con filtros y ordenamiento
3. **Producto Individual** - Galería, detalles, info de cuidados, productos relacionados
4. **Guía de Cuidados** - Acordeones interactivos con información detallada
5. **Contacto** - Formulario funcional y mapa de ubicación

### 🎭 Animaciones
- **Scroll-triggered animations** con Framer Motion
- **Hover effects 3D** en tarjetas de producto
- **Page transitions** suaves
- **Parallax effects** en hero section
- **Loading states** elegantes
- **Cart drawer** con slide-in animation
- **Testimonials carousel** automático

## 🛠️ Stack Tecnológico

- **React 18** - UI Library
- **TypeScript** - Type safety
- **Vite** - Build tool ultra-rápido
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animaciones
- **React Router DOM** - Navegación
- **Zustand** - State management para carrito
- **Lucide React** - Iconografía moderna

## 📦 Instalación

```bash
# Clonar el repositorio
git clone <url>

# Navegar al directorio
cd carnivora-cdmx

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:5173`

## 📂 Estructura del Proyecto

```
carnivora-cdmx/
├── public/                 # Assets estáticos
├── src/
│   ├── components/        # Componentes React
│   │   ├── ui/           # Componentes UI reutilizables
│   │   ├── layout/       # Header, Footer
│   │   ├── home/         # Componentes de Home
│   │   ├── catalog/      # Componentes de catálogo
│   │   ├── cart/         # Carrito de compras
│   │   └── product/      # Componentes de producto
│   ├── pages/            # Páginas principales
│   │   ├── Home.tsx
│   │   ├── Catalog.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── CareGuide.tsx
│   │   └── Contact.tsx
│   ├── store/            # Zustand stores
│   │   └── cartStore.ts
│   ├── data/             # Data estática
│   │   └── products.ts
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   ├── App.tsx           # Componente principal
│   ├── main.tsx          # Entry point
│   └── index.css         # Estilos globales
├── tailwind.config.js    # Configuración Tailwind
├── tsconfig.json         # Configuración TypeScript
└── vite.config.ts        # Configuración Vite
```

## 🌱 Catálogo de Productos

1. **Venus Atrapamoscas** (*Dionaea muscipula*) - $450 → $380 (Oferta)
2. **Drosera Capensis** - $350 (Nuevo)
3. **Nepenthes Ventrata** - $850
4. **Sarracenia Purpurea** - $550 → $480 (Oferta)
5. **Cephalotus Follicularis** - $1200 (Nuevo, Avanzado)
6. **Pinguicula Moranensis** - $300 (Especie Mexicana)
7. **Utricularia Graminifolia** - $400 (Nuevo)
8. **Heliamphora Nutans** - $950

## 🎨 Paleta de Colores

```css
/* Primary - Verde Oscuro */
#2D5016

/* Secondary - Terracota */
#8B4513

/* Accent - Beige Dorado */
#C19A6B

/* Dark */
#1A1A1A

/* Light */
#F5F5F0
```

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## 🔧 Configuración

### Tailwind CSS
El proyecto usa Tailwind CSS con configuración personalizada incluyendo:
- Colores de marca personalizados
- Animaciones custom (float, slide, fade, scale)
- Fuentes personalizadas (Inter, Playfair Display)
- Clases utilitarias adicionales (glass, gradient-primary, hover-lift)

### Zustand Store
El carrito de compras persiste en localStorage automáticamente usando el middleware `persist` de Zustand.

## 📱 Responsive Design

- **Mobile First** approach
- Breakpoints:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px

## 🎯 Próximas Mejoras

- [ ] Integración con pasarela de pago (Stripe/PayPal)
- [ ] Sistema de autenticación de usuarios
- [ ] Historial de pedidos
- [ ] Sistema de reviews y ratings
- [ ] Blog de cuidados
- [ ] Newsletter funcional
- [ ] Panel de administración
- [ ] Backend con Node.js/Express
- [ ] Base de datos (MongoDB/PostgreSQL)

## 📄 Licencia

MIT License - Siéntete libre de usar este proyecto para aprender o como base para tu propio e-commerce.

## 👨‍💻 Autor

Desarrollado con ❤️ para la comunidad de plantas carnívoras en CDMX

---

**Carnívora CDMX** - Tu tienda especializada en plantas extraordinarias 🌿
