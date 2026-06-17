/* ========================================================== */
/* --- 1. LÓGICA DEL FINDER MAC OS ---                        */
/* ========================================================== */

function openMacInfo(nombre, fecha, descripcion, stack) {
    document.getElementById('infoName').textContent = nombre;
    document.getElementById('infoPanelTitle').textContent = nombre + " Info";
    document.getElementById('infoDate').textContent = "Modificado: " + fecha;
    document.getElementById('infoDesc').textContent = descripcion;
    document.getElementById('infoTech').textContent = stack;
    document.getElementById('macInfoPanel').classList.add('active');
}

function closeMacInfo() {
    document.getElementById('macInfoPanel').classList.remove('active');
}

/* ========================================================== */
/* --- 2. LÓGICA DE APP DE NOTAS ---           */
/* ========================================================== */

function actualizarFechasNotas() {
    const ahora = new Date();
    const opcionesFecha = { month: 'long', day: 'numeric', year: 'numeric' };
    const opcionesHora = { hour: 'numeric', minute: '2-digit', hour12: true };

    const textoFecha = ahora.toLocaleDateString('en-US', opcionesFecha);
    const textoHora = ahora.toLocaleTimeString('en-US', opcionesHora);

    document.querySelectorAll('.note-date').forEach(nota => {
        nota.textContent = `${textoFecha} at ${textoHora}`;
    });

    document.querySelectorAll('.sidebar-date').forEach(sidebarItem => {
        sidebarItem.textContent = textoHora;
    });
}

/* ========================================================== */
/* --- 3. INICIALIZACIÓN ---    */
/* ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    actualizarFechasNotas();
    setInterval(actualizarFechasNotas, 60000);

    const searchInput = document.getElementById('notesSearchInput');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase().trim();

            if (val === 'mirkko') {
                e.target.value = '¡Hola curioso! 🚀';
                e.target.style.color = '#d69a00';
                setTimeout(() => { e.target.value = ''; e.target.style.color = ''; }, 2500);
            }

            if (val === 'matrix') {
                document.body.classList.add('matrix-mode');
                e.target.value = 'Despertando a Neo...';
                setTimeout(() => { document.body.classList.remove('matrix-mode'); e.target.value = ''; }, 5000); 
            }
        });

        //  ANIMACIÓN TYPEWRITER 
        const pistas = ['Mirkko', 'Matrix'];
        let indicePista = 0;
        let timerEscritura;
        let intervaloPistas;

        function animarPlaceholder() {
            // Si el usuario está clickeando el input o ya escribió algo, no anima
            if (document.activeElement === searchInput || searchInput.value !== '') return;

            const palabra = pistas[indicePista];
            indicePista = (indicePista + 1) % pistas.length; // Alterna palabras
            
            let charIndex = 6; 

            function borrarSearch() {
                if (document.activeElement === searchInput) { searchInput.placeholder = "Search"; return; }
                if (charIndex > 0) {
                    searchInput.placeholder = "Search".substring(0, charIndex - 1);
                    charIndex--;
                    timerEscritura = setTimeout(borrarSearch, 80);
                } else {
                    timerEscritura = setTimeout(escribirPista, 400); // Pausa antes de escribir
                }
            }

            let pistaIndex = 0;
            function escribirPista() {
                if (document.activeElement === searchInput) { searchInput.placeholder = "Search"; return; }
                if (pistaIndex < palabra.length) {
                    searchInput.placeholder += palabra.charAt(pistaIndex);
                    pistaIndex++;
                    timerEscritura = setTimeout(escribirPista, 150); 
                } else {
                    timerEscritura = setTimeout(borrarPista, 2500);           
                }
            }

            function borrarPista() {
                if (document.activeElement === searchInput) { searchInput.placeholder = "Search"; return; }
                if (pistaIndex > 0) {
                    searchInput.placeholder = palabra.substring(0, pistaIndex - 1);
                    pistaIndex--;
                    timerEscritura = setTimeout(borrarPista, 80);
                } else {
                    timerEscritura = setTimeout(escribirSearch, 400);
                }
            }

            let searchIndex = 0;
            function escribirSearch() {
                if (document.activeElement === searchInput) { searchInput.placeholder = "Search"; return; }
                if (searchIndex < 6) { 
                    searchInput.placeholder += "Search".charAt(searchIndex);
                    searchIndex++;
                    timerEscritura = setTimeout(escribirSearch, 150);
                }
            }

            borrarSearch(); 
        }

        intervaloPistas = setInterval(animarPlaceholder, 10000); 

        searchInput.addEventListener('focus', () => {
            clearTimeout(timerEscritura);
            clearInterval(intervaloPistas);
            searchInput.placeholder = "Search";
        });

        searchInput.addEventListener('blur', () => {
            if (searchInput.value === '') {
                intervaloPistas = setInterval(animarPlaceholder, 10000);
            }
        });
    }

    // ---ANIMACIONES GSAP ---
    if (typeof gsap !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".display-hero", { duration: 1.2, y: 40, opacity: 0, ease: "power3.out", delay: 0.2 });
        gsap.from(".pill-status", { duration: 1, y: 20, opacity: 0, ease: "power2.out", delay: 0.5 });
        gsap.from(".hero-portrait-v2", { duration: 1.2, scale: 0.9, opacity: 0, ease: "back.out(1.5)", delay: 0.6 });
        gsap.from("#inicio p", { duration: 1.2, opacity: 0, ease: "power2.out", delay: 0.8 });
        gsap.from(".tech-stack-wrapper", { duration: 1, y: 30, opacity: 0, ease: "power2.out", delay: 1 });

        gsap.from("#habilidades h2, #habilidades p", {
            scrollTrigger: { trigger: "#habilidades", start: "top 80%" },
            y: 30, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out"
        });
        gsap.from(".folder-interaction-wrapper", {
            scrollTrigger: { trigger: "#habilidades", start: "top 65%" },
            y: 60, scale: 0.9, opacity: 0, duration: 1, ease: "back.out(1.2)"
        });

    const folderWrapper = document.querySelector('.folder-interaction-wrapper');
    if (folderWrapper) {
        folderWrapper.addEventListener('click', function() {
            this.classList.toggle('is-open');
        });
    }

        gsap.from("#proyectos h2, #proyectos p", {
            scrollTrigger: { trigger: "#proyectos", start: "top 80%" },
            y: 30, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out"
        });
        gsap.from(".mac-window", {
            scrollTrigger: { trigger: "#proyectos", start: "top 65%" },
            y: 50, scale: 0.95, opacity: 0, duration: 1, ease: "power3.out"
        });

        gsap.from("#faq h2, #faq p", {
            scrollTrigger: { trigger: "#faq", start: "top 80%" },
            y: 30, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out"
        });
        gsap.from(".notes-window", {
            scrollTrigger: { trigger: "#faq", start: "top 65%" },
            y: 50, opacity: 0, duration: 1, ease: "power3.out"
        });

        const tlContacto = gsap.timeline({
            scrollTrigger: { 
                trigger: ".bottom-sheet-wrapper", 
                start: "top 85%" 
            }
        });

        tlContacto.from(".bottom-sheet-wrapper", {
            y: 100, 
            opacity: 0, 
            duration: 1.2, 
            ease: "power3.out"
        })
        .from(".contact-info-column", {
            x: -30, 
            opacity: 0, 
            duration: 0.8, 
            ease: "power3.out"
        }, "-=0.6") 
        .from(".contact-form-column", {
            x: 30, 
            opacity: 0, 
            duration: 0.8, 
            ease: "power3.out"
        }, "-=0.6"); ;
        
    }
});

    const cursorDiff = document.querySelector('.cursor-difference');

    if (cursorDiff && window.matchMedia("(min-width: 768px)").matches) {
        
        gsap.set(cursorDiff, { xPercent: -50, yPercent: -50 });

        window.addEventListener('mousemove', (e) => {
            gsap.to(cursorDiff, { 
                x: e.clientX, 
                y: e.clientY, 
                duration: 0.15, 
                ease: "power2.out" 
            });
        });

        const interactables = document.querySelectorAll('a, button, input, textarea, .folder-interaction-wrapper, .mac-item, .mac-summary, .ios-contact-card');
        
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => cursorDiff.classList.add('hover-active'));
            el.addEventListener('mouseleave', () => cursorDiff.classList.remove('hover-active'));
        });
    }

    const heroImage = document.querySelector('.hero-portrait-v2');

    if (heroImage && window.matchMedia("(min-width: 768px)").matches) {

        window.addEventListener('mousemove', (e) => {
            const xAxis = (e.clientX / window.innerWidth) * 2 - 1;
            const yAxis = (e.clientY / window.innerHeight) * 2 - 1;

            const maxRotation = 12; 
            const maxTranslation = 15;

            gsap.to(heroImage, {
                duration: 0.8, 
                rotateY: xAxis * maxRotation,
                rotateX: -yAxis * maxRotation, 
                x: xAxis * maxTranslation,
                y: yAxis * maxTranslation,
                ease: "power2.out",
                overwrite: "auto"
            });
        });

        window.document.addEventListener('mouseleave', () => {
            gsap.to(heroImage, {
                duration: 1.5,
                rotateX: 0,
                rotateY: 0,
                x: 0,
                y: 0,
                ease: "elastic.out(1, 0.4)"
            });
        });
    }