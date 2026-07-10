# Presentación Interactiva Premium — Sistema de Gestión Inteligente de Residuos Sólidos para Talara

Esta es una presentación web completamente interactiva, moderna y fluida desarrollada con **HTML5, CSS3 y JavaScript**. El diseño e interactividad están inspirados en la estética limpia de **Apple Keynote**, con un enfoque minimalista, uso extensivo de espacios en blanco y transiciones fluidas de 60 FPS.

El contenido y la estructura han sido completamente adaptados a partir del documento de perfil de proyecto para la provincia de Talara.

---

## 🛠️ Tecnologías Utilizadas

* **Estructura:** HTML5 Semántico
* **Estilos:** CSS3 nativo (Variables CSS, Flexbox, CSS Grid y Media Queries avanzadas)
* **Navegación:** [Reveal.js (v4.5.0)](https://revealjs.com/)
* **Animaciones:** [GSAP (v3.12.2)](https://greensock.com/gsap/) para transiciones, staggers y el diagrama de flujo dinámico.
* **Gráficos:** [Chart.js (v4.4.0)](https://www.chartjs.org/) para las estadísticas y presupuestos financieros.
* **Iconografía:** [Font Awesome 6](https://fontawesome.com/) para una biblioteca limpia de símbolos vectoriales.
* **Tipografías:** Google Fonts (`Montserrat` para encabezados, `Inter` para cuerpo de texto y `JetBrains Mono` para marcas numéricas y pies de página).

---

## 📂 Estructura del Proyecto

```
/
├── index.html                  # Contenedor principal de la presentación y Reveal.js
├── css/
│   ├── style.css               # Diseño global, variables CSS, layouts y tipografías
│   ├── animations.css          # Clases personalizadas de animación GSAP/AOS/CSS
│   └── responsive.css          # Media queries para 4K, 1080p, 768p y tablets
├── js/
│   ├── app.js                  # Inicialización y configuración global
│   ├── presentation.js         # Control de flujo de diapositivas y eventos de Reveal.js
│   ├── animations.js           # Core de animaciones con GSAP y control del flujo animado (slide 8)
│   └── charts.js               # Lógica de renderizado e inicialización de Chart.js (slide 9)
├── assets/
│   ├── images/
│   │   ├── cover.png           # Foto premium generada de la costa de Talara
│   │   ├── problem.png         # Foto real del estado crítico de la quebrada Acholado
│   │   ├── citizen.png         # Foto representativa del ciudadano y la app móvil
│   │   └── sunset.png          # Foto de cierre con los molinos de viento de Talara
│   ├── icons/                  # Iconos del proyecto (vacío por el uso de FA vectoriales)
│   └── lottie/                 # Assets Lottie (vacío por el uso de SVG/GSAP custom)
└── README.md                   # Este archivo
```

---

## 🚀 Cómo Ejecutar la Presentación

1. **Sin servidores locales:** La presentación está optimizada para ejecutarse de forma portátil. Simplemente haz doble clic en el archivo **`index.html`** o ábrelo directamente en tu navegador favorito (Chrome, Edge, Firefox, Safari).
2. **Sin instalaciones:** No es necesario ejecutar `npm install` ni levantar un servidor de desarrollo. Todas las librerías se cargan de forma segura a través de redes CDN estables.

---

## 🎮 Controles de Navegación

* **Avanzar/Retroceder Diapositiva:** Usa las **flechas del teclado** (`←` / `→`), la **barra espaciadora** para avanzar, o haz clic en los controles táctiles situados en la esquina inferior derecha de la pantalla.
* **Desplazamiento Táctil:** En tablets y dispositivos móviles, simplemente desliza el dedo hacia la izquierda o derecha (**Swipe**).
* **Vista General (Overview):** Presiona la tecla **`ESC`** o **`O`** para ver una cuadrícula completa de todas las diapositivas de la presentación.
* **Modo Pantalla Completa:** Presiona la tecla **`F`** para entrar o salir de la pantalla completa del navegador de manera fluida.

---

## 🎨 Características Interactivas Destacadas

1. **Diapositiva 2 (Contexto):** Puntos calientes (**Hotspots**) interactivos que revelan información detallada al pasar el mouse por encima de la fotografía de Talara.
2. **Diapositiva 3 (Diagnóstico):** Renderizado de un gráfico de dona dinámico en Chart.js y estadísticas operativas de SIGERSOL/OEFA.
3. **Diapositiva 4 (Evidencias):** Efecto de cuenta progresiva (**CountUp**) implementado con GSAP en 60 FPS y tarjetas interactivas que entran desde diferentes direcciones con elevación al pasar el cursor.
4. **Diapositiva 5 (Objetivos):** Línea de tiempo vertical interactiva. Haz clic en cualquiera de los objetivos para activar su micro-animación y enfocar la descripción.
5. **Diapositiva 8 (Funcionamiento del Sistema):** Nuestro **Signature Element**. Un flujo animado secuencial donde se dibujan las conexiones y se iluminan los nodos de proceso. Culmina con una pantalla de éxito interactiva y un botón de repetición del flujo.
6. **Diapositiva 9 (Presupuesto):** Gráfico de barras horizontales animado en Chart.js que distribuye los costos por categorías sumando un total de **S/ 62,700.00**.
7. **Diapositiva 10 (Cronograma):** Diagrama de Gantt interactivo con barras de duración que se estiran progresivamente de forma escalonada.
8. **Diapositiva 12 (Conclusiones y Cierre):** Las conclusiones aparecen secuencialmente seguidas de una pantalla de agradecimiento elegante con efectos de resplandor eco-tecnológico.

---

## 👥 Equipo Formulador

* **Yerik Joshua Martínez Guerrero**
* **Eduardo Antonio Álvarez Álvarez**
* **Jesua Ramírez Chira**
* **Santiago Núñez Ramírez**

* **Docente:** Jorge Urbina Sanjinez
* **Institución:** IESTP "Luciano Castillo Colonna" (Talara, 2026)
