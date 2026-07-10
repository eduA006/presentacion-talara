/* ==========================================================================
   INICIALIZACIÓN Y CONFIGURACIÓN GLOBAL
   Configuración de Reveal.js para la presentación de Talara
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Inicializar Reveal.js
    Reveal.initialize({
        // Configuración de dimensiones base (proporción 16:9)
        width: 1200,
        height: 700,
        margin: 0.05,
        minScale: 0.2,
        maxScale: 2.0,

        // Controles de navegación
        controls: true,
        controlsTutorial: true,
        controlsLayout: "bottom-right",
        controlsBackArrows: "faded",
        
        // Progreso y paginación
        progress: true,
        slideNumber: "c / t", // Formato: Diapositiva Actual / Total
        hash: true,
        history: true,
        
        // Centrado de diapositivas (desactivado para usar nuestro propio layout Keynote)
        center: false,
        
        // Transiciones globales
        transition: "fade", // none/fade/slide/convex/concave/zoom
        transitionSpeed: "slow", // default/fast/slow
        backgroundTransition: "fade", // none/fade/slide/convex/concave/zoom
        
        // Teclado y navegación
        keyboard: true,
        overview: true,
        help: true,
        
        // Gestos táctiles para móviles/tablets
        touch: true,
        
        // Loop infinito (desactivado)
        loop: false,

        // Desactivar centrado vertical automático para mantener consistencia de márgenes
        disableLayout: false
    });

    console.log("Reveal.js inicializado correctamente.");
});
