/* ==========================================================================
   GESTOR DE GRÁFICOS (CHART.JS)
   Inicialización y animaciones de gráficos estadísticos y financieros
   ========================================================================== */

window.TalaraCharts = {
    // Instancias de Chart.js
    instances: {
        diagnosis: null,
        budget: null
    },

    // Colores del sistema de diseño
    colors: {
        emerald: "#10b981",
        emeraldLight: "rgba(16, 185, 129, 0.2)",
        blue: "#2563eb",
        blueLight: "rgba(37, 99, 235, 0.1)",
        red: "#ef4444",
        redLight: "rgba(239, 68, 68, 0.2)",
        slate: "#64748b",
        slateLight: "rgba(100, 116, 139, 0.1)",
        sky: "#0ea5e9",
        cyan: "#06b6d4",
        teal: "#0d9488"
    },

    // Método disparado cuando una diapositiva se activa
    onSlideActive(slideId) {
        if (slideId === "slide-3") {
            this.createDiagnosisChart();
        } else if (slideId === "slide-9") {
            this.createBudgetChart();
        }
    },

    // Método disparado cuando se sale de una diapositiva
    onSlideReset(slideId) {
        if (slideId === "slide-3" && this.instances.diagnosis) {
            this.instances.diagnosis.destroy();
            this.instances.diagnosis = null;
        } else if (slideId === "slide-9" && this.instances.budget) {
            this.instances.budget.destroy();
            this.instances.budget = null;
        }
    },

    // Gráfico de Diagnóstico (Dona)
    createDiagnosisChart() {
        const ctx = document.getElementById("chart-diagnosis");
        if (!ctx) return;

        // Si ya existe, lo destruimos para reiniciar la animación
        if (this.instances.diagnosis) {
            this.instances.diagnosis.destroy();
        }

        // Datos del PDF: 22,000 toneladas totales.
        // Capacidad operativa municipal estimada en 82% frente al 18% excedido/acumulado sin atender oportunamente.
        this.instances.diagnosis = new Chart(ctx, {
            type: "doughnut",
            data: {
                labels: ["Residuos Recolectados", "Residuos Excedidos / Acumulados"],
                datasets: [{
                    data: [18040, 3960], // 82% vs 18% (Total: 22,000 Tn)
                    backgroundColor: [this.colors.blue, this.colors.red],
                    borderColor: "#ffffff",
                    borderWidth: 3,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "75%",
                plugins: {
                    legend: {
                        display: false // Leyenda personalizada en HTML
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed !== null) {
                                    label += new Intl.NumberFormat('es-PE').format(context.parsed) + ' toneladas';
                                }
                                return label;
                            }
                        }
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 1500,
                    easing: "easeOutQuart"
                }
            }
        });
    },

    // Gráfico de Presupuesto (Barras Horizontales)
    createBudgetChart() {
        const ctx = document.getElementById("chart-budget");
        if (!ctx) return;

        if (this.instances.budget) {
            this.instances.budget.destroy();
        }

        // Datos del Presupuesto (en Soles S/)
        const budgetData = {
            labels: [
                "Recursos Humanos",
                "Equipamiento",
                "Contingencias (10%)",
                "Difusión",
                "Infraestructura",
                "Software",
                "Capacitación"
            ],
            datasets: [{
                data: [35000, 6500, 5700, 5000, 4800, 3500, 2200],
                backgroundColor: [
                    this.colors.blue,      // RRHH
                    this.colors.emerald,   // Equipamiento
                    this.colors.emeraldLight, // Contingencias (Muted)
                    this.colors.sky,       // Difusión
                    this.colors.cyan,      // Infraestructura
                    this.colors.teal,      // Software
                    this.colors.slate      // Capacitación
                ],
                borderRadius: 6,
                borderWidth: 0,
                barThickness: 24
            }]
        };

        this.instances.budget = new Chart(ctx, {
            type: "bar",
            data: budgetData,
            options: {
                indexAxis: "y", // Barras horizontales
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // No mostrar leyenda arriba
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return "Costo: S/ " + new Intl.NumberFormat('es-PE', { minimumFractionDigits: 2 }).format(context.parsed.x);
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: "JetBrains Mono",
                                size: 10
                            },
                            color: "#64748b"
                        }
                    },
                    y: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: "Inter",
                                weight: 600,
                                size: 11
                            },
                            color: "#0f172a"
                        }
                    }
                },
                animation: {
                    duration: 1800,
                    easing: "easeOutElastic"
                }
            }
        });
    }
};
