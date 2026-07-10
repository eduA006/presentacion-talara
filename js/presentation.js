/* ==========================================================================
   GESTOR DE EVENTOS Y FLUJO DE PRESENTACIÓN
   Puente de comunicación entre Reveal.js, GSAP y Chart.js
   ========================================================================== */

// Registro global de diapositivas cargadas
window.TalaraPresentation = {
    currentSlideId: "slide-1",
    
    // Método para inicializar eventos
    init() {
        // Evento cuando la presentación está lista
        Reveal.on("ready", (event) => {
            this.handleSlideChange(event.currentSlide);
        });

        // Evento cuando se cambia de diapositiva
        Reveal.on("slidechanged", (event) => {
            this.handleSlideChange(event.currentSlide);
            this.resetPreviousSlide(event.previousSlide);
        });

        // Habilitar modo pantalla completa al presionar la tecla 'F'
        document.addEventListener("keydown", (e) => {
            if (e.key === "f" || e.key === "F") {
                this.toggleFullScreen();
            }
        });
    },

    // Lógica al activar una diapositiva
    handleSlideChange(slideElement) {
        if (!slideElement) return;
        const slideId = slideElement.getAttribute("id");
        this.currentSlideId = slideId;
        
        console.log(`Diapositiva activa: ${slideId}`);

        // 1. Ejecutar animaciones de gráficos en js/charts.js
        if (window.TalaraCharts && typeof window.TalaraCharts.onSlideActive === "function") {
            window.TalaraCharts.onSlideActive(slideId);
        }

        // 2. Ejecutar animaciones de elementos en js/animations.js
        if (window.TalaraAnimations && typeof window.TalaraAnimations.onSlideActive === "function") {
            window.TalaraAnimations.onSlideActive(slideId);
        }
    },

    // Lógica para reiniciar o limpiar la diapositiva anterior
    resetPreviousSlide(slideElement) {
        if (!slideElement) return;
        const slideId = slideElement.getAttribute("id");

        console.log(`Limpiando diapositiva anterior: ${slideId}`);

        // Reiniciar animaciones de gráficos
        if (window.TalaraCharts && typeof window.TalaraCharts.onSlideReset === "function") {
            window.TalaraCharts.onSlideReset(slideId);
        }

        // Reiniciar animaciones de elementos
        if (window.TalaraAnimations && typeof window.TalaraAnimations.onSlideReset === "function") {
            window.TalaraAnimations.onSlideReset(slideId);
        }
    },

    // Alternar Pantalla Completa de forma limpia
    toggleFullScreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch((err) => {
                console.error(`Error al intentar activar pantalla completa: ${err.message}`);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }
};

// Inicializar el gestor de la presentación
document.addEventListener("DOMContentLoaded", () => {
    window.TalaraPresentation.init();
});
