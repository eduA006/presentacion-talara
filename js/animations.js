/* ==========================================================================
   ORQUESTADOR DE ANIMACIONES (GSAP)
   Animaciones premium y firma visual interactiva (Slide 8)
   ========================================================================== */

window.TalaraAnimations = {
    // Almacén de líneas de tiempo de GSAP para controlarlas en slidechanged
    timelines: {},

    // Método principal disparado al activar una diapositiva
    onSlideActive(slideId) {
        this.resetAllScrollTriggers();

        switch (slideId) {
            case "slide-1":
                this.animateCover();
                break;
            case "slide-2":
                this.animateContext();
                break;
            case "slide-4":
                this.animateEvidence();
                break;
            case "slide-5":
                this.animateObjectives();
                break;
            case "slide-6":
                this.animateBeneficiaries();
                break;
            case "slide-7":
                this.animateAlternatives();
                break;
            case "slide-8":
                this.animateFlowDiagram();
                break;
            case "slide-10":
                this.animateGantt();
                break;
            case "slide-11":
                this.animateBenefits();
                break;
            case "slide-12":
                this.animateConclusions();
                break;
        }
    },

    // Método disparado al abandonar una diapositiva
    onSlideReset(slideId) {
        if (this.timelines[slideId]) {
            this.timelines[slideId].kill();
            delete this.timelines[slideId];
        }

        // Resets específicos
        if (slideId === "slide-8") {
            this.resetFlowDiagram();
        }
        if (slideId === "slide-12") {
            this.resetConclusions();
        }
    },

    resetAllScrollTriggers() {
        // Limpieza de estados GSAP generales
        gsap.killTweensOf("*");
    },

    // Helper: Animación de números CountUp usando GSAP
    animateNumbers(selector) {
        const counters = document.querySelectorAll(selector);
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute("data-target"), 10);
            if (isNaN(target)) return;

            const obj = { value: 0 };
            gsap.to(obj, {
                value: target,
                duration: 2.2,
                ease: "power2.out",
                onUpdate: () => {
                    counter.innerText = Math.floor(obj.value).toLocaleString('es-PE');
                }
            });
        });
    },

    // 1. Portada (Slide 1)
    animateCover() {
        const tl = gsap.timeline();
        this.timelines["slide-1"] = tl;

        // Resetear elementos
        gsap.set("#title-anim", { opacity: 0, y: 30 });
        gsap.set("#subtitle-anim", { opacity: 0 });
        gsap.set(".team-member", { opacity: 0, y: 15 });
        gsap.set(".docent-group", { opacity: 0 });

        // Secuencia
        tl.to("#title-anim", { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" })
          .to("#subtitle-anim", { opacity: 1, duration: 0.8 }, "-=0.5")
          .to(".team-member", { 
              opacity: 1, 
              y: 0, 
              stagger: 0.2, 
              duration: 0.8, 
              ease: "power2.out" 
          }, "-=0.3")
          .to(".docent-group", { opacity: 1, duration: 0.8 }, "-=0.6");
    },

    // 2. Contexto (Slide 2)
    animateContext() {
        const tl = gsap.timeline();
        this.timelines["slide-2"] = tl;

        // Resetear info box y hotspots
        gsap.set(".context-info-box", { opacity: 0, x: -50 });
        gsap.set(".hotspot", { opacity: 0, scale: 0 });

        // Secuencia
        tl.to(".context-info-box", { opacity: 1, x: 0, duration: 1, ease: "power3.out" })
          .to(".hotspot", { 
              opacity: 1, 
              scale: 1, 
              stagger: 0.3, 
              duration: 0.8, 
              ease: "back.out(1.7)" 
          }, "-=0.4");
    },

    // 3. Evidencias (Slide 4)
    animateEvidence() {
        const tl = gsap.timeline();
        this.timelines["slide-4"] = tl;

        // Resetear tarjetas y contadores
        gsap.set("#card-ev-1", { opacity: 0, x: -80 });
        gsap.set("#card-ev-2", { opacity: 0, y: 80 });
        gsap.set("#card-ev-3", { opacity: 0, y: -80 });
        gsap.set("#card-ev-4", { opacity: 0, x: 80 });

        // Animación de entrada de las 4 tarjetas (direcciones diferentes)
        tl.to("#card-ev-1", { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" })
          .to("#card-ev-2", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
          .to("#card-ev-3", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
          .to("#card-ev-4", { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
          .add(() => {
              // Lanzar el CountUp de números una vez que entran las tarjetas
              this.animateNumbers(".counter");
          }, "-=0.4");
    },

    // 4. Objetivos (Slide 5)
    animateObjectives() {
        const tl = gsap.timeline();
        this.timelines["slide-5"] = tl;

        // Resetear caja general y timeline items
        gsap.set(".objective-general-box", { opacity: 0, scale: 0.95 });
        gsap.set(".timeline-item", { opacity: 0, x: 40 });
        gsap.set(".timeline-line", { scaleY: 0, transformOrigin: "top" });

        // Animación
        tl.to(".objective-general-box", { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" })
          .to(".timeline-line", { scaleY: 1, duration: 0.8, ease: "none" })
          .to(".timeline-item", { 
              opacity: 1, 
              x: 0, 
              stagger: 0.25, 
              duration: 0.6, 
              ease: "power2.out" 
          }, "-=0.6")
          .add(() => {
              this.setupObjectivesClickInteractions();
          });
    },

    // Interactividad en Timeline: Click activa e interactúa con iconos
    setupObjectivesClickInteractions() {
        const items = document.querySelectorAll(".timeline-item");
        items.forEach(item => {
            // Eliminar listeners previos
            const newItem = item.cloneNode(true);
            item.parentNode.replaceChild(newItem, item);
        });

        const newItems = document.querySelectorAll(".timeline-item");
        
        // Activar el primero por defecto
        if (newItems.length > 0) newItems[0].classList.add("active");

        newItems.forEach(item => {
            newItemListener = () => {
                newItems.forEach(i => i.classList.remove("active"));
                item.classList.add("active");
                
                // Micro-animación de rebote físico en el icono al hacer clic
                const icon = item.querySelector(".timeline-icon");
                gsap.fromTo(icon, 
                    { scale: 0.7 }, 
                    { scale: 1, duration: 0.5, ease: "back.out(2)" }
                );
            };
            item.addEventListener("click", newItemListener);
        });
    },

    // 5. Beneficiarios (Slide 6)
    animateBeneficiaries() {
        const tl = gsap.timeline();
        this.timelines["slide-6"] = tl;

        // Medir y preparar trazados SVG
        const paths = document.querySelectorAll(".connection-line");
        paths.forEach(path => {
            const length = path.getTotalLength();
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        });

        // Resetear nodos
        gsap.set("#node-ben-center", { opacity: 0, scale: 0 });
        gsap.set(".beneficiary-node", { opacity: 0, scale: 0.9 });

        // Secuencia
        tl.to("#node-ben-center", { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.5)" })
          .to(paths, { 
              strokeDashoffset: 0, 
              stagger: 0.15, 
              duration: 1.2, 
              ease: "power2.out" 
          }, "-=0.3")
          .to(".beneficiary-node", { 
              opacity: 1, 
              scale: 1, 
              stagger: 0.2, 
              duration: 0.6, 
              ease: "power2.out" 
          }, "-=0.8");
    },

    // 6. Alternativas (Slide 7)
    animateAlternatives() {
        const tl = gsap.timeline();
        this.timelines["slide-7"] = tl;

        // Resetear
        gsap.set("#alt-card-1", { opacity: 0, y: 50 });
        gsap.set("#alt-card-2", { opacity: 0, y: 50, scale: 1 });
        gsap.set("#alt-card-2 .success-checkmark-wrapper", { scale: 0, opacity: 0 });

        // Animación
        tl.to("#alt-card-1", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
          .to("#alt-card-2", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
          .to("#alt-card-2", { 
              scale: 1.03, 
              duration: 0.6, 
              ease: "power2.out" 
          })
          .to("#alt-card-2 .success-checkmark-wrapper", {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              ease: "back.out(2)"
          }, "-=0.2");
    },

    // 7. DIAGRAMA DE FLUJO (Firma Visual - Slide 8)
    animateFlowDiagram() {
        const tl = gsap.timeline();
        this.timelines["slide-8"] = tl;

        // Resetear flechas
        const lines = document.querySelectorAll(".flow-line");
        lines.forEach(line => {
            line.classList.remove("active");
            const length = 100; // Longitud aproximada de la línea recta
            gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        });

        // Resetear nodos
        gsap.set(".flow-node", { opacity: 0.3, scale: 0.9 });
        gsap.set("#success-screen", { opacity: 0, visibility: "hidden" });
        gsap.set(".success-card", { scale: 0.8 });

        // Secuencia secuencial del flujo
        // Nodo 1: Ciudadano
        tl.to("#node-flow-1", { opacity: 1, scale: 1.1, duration: 0.6, ease: "back.out(1.5)" })
          .to("#node-flow-1", { scale: 1, duration: 0.2 })
          
          // Flecha 1
          .add(() => document.getElementById("flow-line-1").classList.add("active"))
          .to("#flow-line-1", { strokeDashoffset: 0, duration: 0.5, ease: "none" })
          
          // Nodo 2: Captura Foto (Efecto flash en icono de cámara)
          .to("#node-flow-2", { opacity: 1, scale: 1.1, duration: 0.6, ease: "back.out(1.5)" })
          .to("#node-flow-2", { scale: 1, duration: 0.2 })
          .fromTo("#node-flow-2 .node-icon-circle", 
              { filter: "brightness(1)" }, 
              { filter: "brightness(3)", duration: 0.1, yoyo: true, repeat: 3 }
          )
          
          // Flecha 2
          .add(() => document.getElementById("flow-line-2").classList.add("active"))
          .to("#flow-line-2", { strokeDashoffset: 0, duration: 0.5, ease: "none" })
          
          // Nodo 3: Aplicación
          .to("#node-flow-3", { opacity: 1, scale: 1.1, duration: 0.6, ease: "back.out(1.5)" })
          .to("#node-flow-3", { scale: 1, duration: 0.2 })
          
          // Flecha 3
          .add(() => document.getElementById("flow-line-3").classList.add("active"))
          .to("#flow-line-3", { strokeDashoffset: 0, duration: 0.5, ease: "none" })
          
          // Nodo 4: Servidor Cloud (Microanimación de salto)
          .to("#node-flow-4", { opacity: 1, scale: 1.1, duration: 0.6, ease: "back.out(1.5)" })
          .to("#node-flow-4", { scale: 1, duration: 0.2 })
          .to("#node-flow-4 .node-icon-circle", { y: -8, yoyo: true, repeat: 3, duration: 0.2 })
          
          // Flecha 4
          .add(() => document.getElementById("flow-line-4").classList.add("active"))
          .to("#flow-line-4", { strokeDashoffset: 0, duration: 0.5, ease: "none" })
          
          // Nodo 5: Municipalidad
          .to("#node-flow-5", { opacity: 1, scale: 1.1, duration: 0.6, ease: "back.out(1.5)" })
          .to("#node-flow-5", { scale: 1, duration: 0.2 })
          
          // Flecha 5
          .add(() => document.getElementById("flow-line-5").classList.add("active"))
          .to("#flow-line-5", { strokeDashoffset: 0, duration: 0.5, ease: "none" })
          
          // Nodo 6: Personal y Éxito
          .to("#node-flow-6", { opacity: 1, scale: 1.1, duration: 0.6, ease: "back.out(1.5)" })
          .to("#node-flow-6", { scale: 1, duration: 0.2 })
          
          // Cierre: Mostrar pantalla de Éxito
          .to("#success-screen", { opacity: 1, visibility: "visible", duration: 0.6, delay: 0.8 })
          .to(".success-card", { scale: 1, duration: 0.6, ease: "back.out(1.5)" }, "-=0.3")
          .fromTo(".big-check-circle", 
              { scale: 0.3 }, 
              { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" }
          );

        // Vincular botón de reiniciar flujo
        const btnRestart = document.getElementById("btn-restart-flow");
        if (btnRestart) {
            btnRestart.onclick = () => {
                this.resetFlowDiagram();
                this.animateFlowDiagram();
            };
        }
    },

    resetFlowDiagram() {
        gsap.set("#success-screen", { opacity: 0, visibility: "hidden" });
        gsap.set(".success-card", { scale: 0.8 });
        gsap.set(".flow-node", { opacity: 0.3, scale: 0.9 });
        
        const lines = document.querySelectorAll(".flow-line");
        lines.forEach(line => {
            line.classList.remove("active");
            gsap.set(line, { strokeDashoffset: 100 });
        });
    },

    // 8. Cronograma - Gantt (Slide 10)
    animateGantt() {
        const tl = gsap.timeline();
        this.timelines["slide-10"] = tl;

        // Capturar anchos originales de las barras
        const bars = document.querySelectorAll(".gantt-bar");
        
        bars.forEach(bar => {
            // Guardar el ancho original en un data attribute si no existe
            if (!bar.getAttribute("data-target-width")) {
                const targetWidth = bar.style.width;
                bar.setAttribute("data-target-width", targetWidth);
            }
            // Resetear ancho a 0%
            gsap.set(bar, { width: "0%" });
        });

        // Animar el crecimiento de las barras una a una
        bars.forEach((bar, index) => {
            const targetWidth = bar.getAttribute("data-target-width");
            tl.to(bar, {
                width: targetWidth,
                duration: 0.7,
                ease: "power2.out"
            }, index === 0 ? 0 : "-=0.55"); // Superponer animaciones de forma escalonada
        });
    },

    // 9. Beneficios (Slide 11)
    animateBenefits() {
        const tl = gsap.timeline();
        this.timelines["slide-11"] = tl;

        // Resetear bloques
        gsap.set("#benefit-block-1", { opacity: 0, x: -80 });
        gsap.set("#benefit-block-2", { opacity: 0, x: 80 });
        gsap.set("#benefit-block-3", { opacity: 0, y: 80 });
        gsap.set("#benefit-block-4", { opacity: 0, scale: 0.8, filter: "blur(10px)" });

        // Secuencia (cada uno con un efecto único)
        tl.to("#benefit-block-1", { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" })
          .to("#benefit-block-2", { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
          .to("#benefit-block-3", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
          .to("#benefit-block-4", { 
              opacity: 1, 
              scale: 1, 
              filter: "blur(0px)", 
              duration: 1, 
              ease: "power2.out" 
          }, "-=0.6");
    },

    // 10. Conclusiones y Cierre (Slide 12)
    animateConclusions() {
        const tl = gsap.timeline();
        this.timelines["slide-12"] = tl;

        // Resetear conclusiones y pantalla de gracias
        gsap.set(".conclusion-item", { opacity: 0, y: 30, filter: "blur(6px)" });
        gsap.set("#thanks-screen", { opacity: 0, visibility: "hidden" });
        gsap.set(".thanks-title", { y: -30, opacity: 0 });

        // Secuencia
        tl.to("#conclusion-item-1", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8 })
          .to("#conclusion-item-2", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8 }, "+=0.6")
          .to("#conclusion-item-3", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8 }, "+=0.6")
          
          // Pantalla final de gracias (cierre elegante)
          .to("#thanks-screen", { 
              opacity: 1, 
              visibility: "visible", 
              duration: 1.2, 
              ease: "power2.out" 
          }, "+=1.5")
          .to(".thanks-title", { 
              y: 0, 
              opacity: 1, 
              duration: 1, 
              ease: "back.out(1.5)" 
          }, "-=0.5")
          .fromTo(".thanks-subtitle", 
              { opacity: 0 }, 
              { opacity: 1, duration: 0.8 }
          )
          .fromTo(".thanks-footer", 
              { opacity: 0, y: 10 }, 
              { opacity: 1, y: 0, duration: 0.8 }
          );
    },

    resetConclusions() {
        gsap.set(".conclusion-item", { opacity: 0, y: 30, filter: "blur(6px)" });
        gsap.set("#thanks-screen", { opacity: 0, visibility: "hidden" });
    }
};
