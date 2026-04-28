# Gonzalo Yobanni — Portafolio Web

> Portafolio personal de desarrollo web. Diseñado **Mobile-First** con animaciones fluidas, efectos 3D e interacciones táctiles.

**🔗 Live:** _[Tu URL de Vercel irá aquí]_

---

## ✨ Características

- 🌑 **Dark Mode** como estilo base
- 🎯 **Mobile-First** — Optimizado para pantallas táctiles
- 🔮 **Orbes de fondo animadas** — Efecto de profundidad 3D sin Three.js
- 📜 **Marquee infinito** — Cinta animada de palabras clave
- 👤 **Sección "Sobre mí"** — Con avatar y chips de tecnologías
- 📊 **Contadores animados** — Stats que cuentan desde 0 al entrar en pantalla
- 🧰 **Arsenal / Skills** — Cards interactivas con glassmorphism
- 🗓️ **Línea de Tiempo** — Experiencia revelada con animaciones de scroll
- 🃏 **Carrusel de proyectos** — Swipe horizontal con dots paginadores
- 📬 **Sección de contacto** — Email + WhatsApp directo
- 💬 **Botón flotante de WhatsApp** — Con Easter egg: deslizarlo hacia arriba lanza una animación 3D de moneda
- 📊 **Barra de progreso de lectura** — Línea de neón que crece con el scroll
- 📱 **Menú Bottom Sheet** — Navegación estilo app nativa

## 🛠️ Tech Stack

| Herramienta | Uso |
|---|---|
| [React](https://react.dev) + [Vite](https://vitejs.dev) | Framework y bundler |
| [Framer Motion](https://www.framer.com/motion/) | Animaciones y gestos |
| [Lucide React](https://lucide.dev) | Iconos |
| CSS Modules | Estilos escopados por componente |
| Vanilla CSS | Variables globales, Dark Mode |

## 🚀 Desarrollo local

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build
```

## 📁 Estructura

```
src/
├── components/
│   ├── About.jsx          # Sección sobre mí
│   ├── Contact.jsx        # Formulario + info de contacto
│   ├── Hero.jsx           # Pantalla inicial
│   ├── Marquee.jsx        # Cinta de texto infinita
│   ├── Navbar.jsx         # Menú Bottom Sheet
│   ├── Projects.jsx       # Carrusel de proyectos
│   ├── Skills.jsx         # Grid de habilidades
│   ├── Splash.jsx         # Pantalla de carga
│   ├── Stats.jsx          # Contadores animados
│   ├── Timeline.jsx       # Línea de tiempo
│   └── WhatsAppButton.jsx # Botón flotante (con Easter egg 🪙)
└── App.jsx
public/
└── images/
    └── profile.jpg        # ← Aquí va tu foto de perfil
```

## 🌐 Deploy en Vercel

1. Sube este repositorio a GitHub
2. En [vercel.com](https://vercel.com) → **Add New → Project → Import**
3. Seleccioná tu repo — Vercel detecta Vite automáticamente
4. Click **Deploy** — ¡Listo!

---

Made with ❤️ and React
