# Portfolio Interactivo 

## Contexto Formativo
**Institución:** Universidad Tecnológica Nacional (UTN.BA) -
**Alumno:** Mirko Alejandro Bangert Furlan

---

## Descripción del Proyecto
Este proyecto es un Portfolio Personal interactivo que nace y evoluciona a partir del trabajo final del curso de Bootstrap, cuya premisa evaluativa principal era la implementación y el dominio de este framework. Tomando esa base estructural, el objetivo principal fue ir más allá de una página estática tradicional, creando una experiencia de usuario (UX) inmersiva. 

La interfaz rinde homenaje al minimalismo y la estética del **ecosistema Apple**, replicando aplicaciones nativas y microinteracciones fluidas para demostrar habilidades avanzadas de maquetación y programación lógica en el navegador.

---

## Características Principales 
1. **Diseño inspirado en macOS/iOS:** - Sección de **Proyectos** construida como una ventana interactiva del *Finder* de Mac, con barra lateral y panel de información ("Get Info") funcional.
   - Sección de **FAQ** recreando la aplicación *Notas de Apple*, adaptando su diseño a un carrusel táctil en dispositivos móviles.
   - Panel de **Contacto** basado en los *Widgets* de iOS y hojas de diálogo (*Bottom Sheets*) del sistema.

2. **Animaciones Avanzadas (GSAP):**
   - Implementación profunda de **GSAP (GreenSock Animation Platform)** y **ScrollTrigger** para orquestar la aparición fluida de elementos al hacer scroll.
   - Uso de `gsap.timeline()` para coreografiar secuencias complejas sin solapamientos.

3. **Microinteracciones y Efectos Premium:**
   - **Cursor Customizado (Blend Mode):** Reemplazo del cursor del sistema por un punto interactivo que utiliza `mix-blend-mode: difference` para invertir colores dinámicamente al pasar sobre el contenido.
   - **Tilt 3D en Hero:** La imagen principal calcula la posición exacta del ratón en la ventana (`window.innerWidth/Height`) para generar una perspectiva tridimensional fluida con límites matemáticos.
   - **Typewriter Easter Eggs:** Lógica en JavaScript puro para un placeholder animado en el buscador de notas.

4. **Diseño Responsivo y Rendimiento:**
   - Adaptación total a dispositivos móviles (Mobile-First) utilizando *Media Queries* y el sistema de grillas flex de Bootstrap.
   - Uso de patrones SVG incrustados (*Topographic pattern*) para texturas de fondo premium sin comprometer el rendimiento ni el peso de carga de la web.

---

## Stack Tecnológico
- **HTML5:** Semántica estructural.
- **CSS3:** Variables nativas (`:root`), Flexbox, CSS Grid, animaciones `@keyframes`, pseudo-elementos, y filtros de sistema (`backdrop-filter`).
- **JavaScript Vanilla (ES6):** Manipulación del DOM, eventos de ratón, cálculo de coordenadas e intervalos de tiempo.
- **Bootstrap 5.3:** Sistema de grillas y clases utilitarias de soporte.
- **GSAP 3.12:** Motor de animación principal.
- **Formspree & Cal.com:** Integraciones externas para el procesamiento de correos electrónicos y agendamiento de reuniones en tiempo real.

---

##  Estructura del Proyecto
- `index.html`: Archivo principal con toda la maquetación semántica.
- `Style.css`: Hoja de estilos que contiene las variables visuales y el diseño de la interfaz gráfica.
- `script.js`: Toda la lógica interactiva, cálculos matemáticos del DOM, animaciones GSAP y eventos del cursor.
- `IMG/`: Directorio optimizado con los recursos gráficos del proyecto.
