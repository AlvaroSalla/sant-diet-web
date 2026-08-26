/**
 * SantDiet - JavaScript Principal
 * Funcionalidades: Sidebar Navigation, Scroll Reveal (Intersection Observer), 
 * Active Link Highlighting, Smooth Scroll
 */

(function() {
    'use strict';

    // ==========================================================================
    // CONFIGURACIÓN Y CONSTANTES
    // ==========================================================================
    const SELECTORS = {
        sidebar: '#sidebar',
        sidebarToggle: '#sidebarToggle',
        sidebarClose: '#sidebarClose',
        sidebarOverlay: '#sidebarOverlay',
        sidebarLinks: '.sidebar__link',
        mainWrapper: '#mainWrapper',
        revealElements: '[data-reveal]',
        sections: 'section[id]',
    };

    const CLASSES = {
        sidebarCollapsed: 'collapsed',
        sidebarOpen: 'open',
        overlayVisible: 'visible',
        revealVisible: 'is-visible',
        linkActive: 'sidebar__link--active',
    };

    const ATTRS = {
        expanded: 'aria-expanded',
        section: 'data-section',
    };

    // ==========================================================================
    // ESTADO GLOBAL
    // ==========================================================================
    const state = {
        sidebar: null,
        sidebarToggle: null,
        sidebarClose: null,
        sidebarOverlay: null,
        mainWrapper: null,
        sidebarLinks: [],
        revealObserver: null,
        sectionObserver: null,
        sections: [],
        prefersReducedMotion: false,
        isMobile: false,
    };

    // ==========================================================================
    // UTILIDADES
    // ==========================================================================
    const $ = (selector, context = document) => context.querySelector(selector);
    const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

    const debounce = (fn, delay) => {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(null, args), delay);
        };
    };

    const throttle = (fn, limit) => {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                fn.apply(null, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };

    // ==========================================================================
    // SIDEBAR NAVIGATION
    // ==========================================================================
    function initSidebar() {
        state.sidebar = $(SELECTORS.sidebar);
        state.sidebarToggle = $(SELECTORS.sidebarToggle);
        state.sidebarClose = $(SELECTORS.sidebarClose);
        state.sidebarOverlay = $(SELECTORS.sidebarOverlay);
        state.mainWrapper = $(SELECTORS.mainWrapper);
        state.sidebarLinks = $$(SELECTORS.sidebarLinks);

        if (!state.sidebar) return;

        // Detectar móvil
        const checkMobile = () => {
            state.isMobile = window.innerWidth < 768;
            state.sidebarClose.hidden = !state.isMobile;
            state.sidebarOverlay.hidden = !state.isMobile;
            
            // En desktop, el sidebar empieza abierto
            if (!state.isMobile) {
                state.sidebar.classList.remove(CLASSES.sidebarOpen);
                state.sidebar.classList.remove(CLASSES.sidebarCollapsed);
                state.sidebarToggle.setAttribute(ATTRS.expanded, 'true');
            } else {
                // En móvil, empieza cerrado
                state.sidebar.classList.remove(CLASSES.sidebarOpen);
            }
        };

        checkMobile();
        window.addEventListener('resize', debounce(checkMobile, 150));

        // Toggle en desktop (colapsar/expandir)
        state.sidebarToggle.addEventListener('click', () => {
            if (state.isMobile) return;
            
            const isCollapsed = state.sidebar.classList.toggle(CLASSES.sidebarCollapsed);
            state.sidebarToggle.setAttribute(ATTRS.expanded, !isCollapsed);
            
            // Animación del icono
            state.sidebarToggle.style.transform = isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)';
        });

        // Abrir en móvil (drawer)
        function openMobileSidebar() {
            if (!state.isMobile) return;
            state.sidebar.classList.add(CLASSES.sidebarOpen);
            state.sidebarOverlay.classList.add(CLASSES.overlayVisible);
            document.body.style.overflow = 'hidden';
        }

        // Cerrar en móvil
        function closeMobileSidebar() {
            if (!state.isMobile) return;
            state.sidebar.classList.remove(CLASSES.sidebarOpen);
            state.sidebarOverlay.classList.remove(CLASSES.overlayVisible);
            document.body.style.overflow = '';
        }

        // Cerrar al click en overlay
        state.sidebarOverlay.addEventListener('click', closeMobileSidebar);

        // Botón cerrar en móvil
        state.sidebarClose.addEventListener('click', closeMobileSidebar);

        // Cerrar al click en link (mobile)
        state.sidebarLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (state.isMobile) {
                    closeMobileSidebar();
                }
            });
        });

        // Tecla Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && state.isMobile && state.sidebar.classList.contains(CLASSES.sidebarOpen)) {
                closeMobileSidebar();
            }
        });

        // Entrada suave inicial (desktop)
        if (!state.isMobile) {
            state.sidebar.style.transform = 'translateX(-100%)';
            state.sidebar.style.opacity = '0';
            requestAnimationFrame(() => {
                state.sidebar.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
                state.sidebar.style.transform = 'translateX(0)';
                state.sidebar.style.opacity = '1';
            });
        }
    }

    // ==========================================================================
    // ACTIVE LINK HIGHLIGHTING (Intersection Observer)
    // ==========================================================================
    function initActiveLinkHighlighting() {
        state.sections = $$(SELECTORS.sections);
        state.sidebarLinks = $$(SELECTORS.sidebarLinks);

        if (!state.sections.length || !state.sidebarLinks.length) return;

        // Mapear links a secciones
        const sectionMap = new Map();
        state.sidebarLinks.forEach(link => {
            const sectionId = link.getAttribute(ATTRS.section);
            if (sectionId) {
                sectionMap.set(sectionId, link);
            }
        });

        const options = {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0.1
        };

        state.sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const sectionId = entry.target.id;
                const link = sectionMap.get(sectionId);
                
                if (link) {
                    if (entry.isIntersecting) {
                        // Remover active de todos
                        state.sidebarLinks.forEach(l => l.classList.remove(CLASSES.linkActive));
                        // Agregar active al actual
                        link.classList.add(CLASSES.linkActive);
                    }
                }
            });
        }, options);

        state.sections.forEach(section => {
            state.sectionObserver.observe(section);
        });

        // Fallback: activar primer link si ninguno está visible al cargar
        setTimeout(() => {
            const hasActive = state.sidebarLinks.some(l => l.classList.contains(CLASSES.linkActive));
            if (!hasActive && state.sidebarLinks.length > 0) {
                state.sidebarLinks[0].classList.add(CLASSES.linkActive);
            }
        }, 500);
    }

    // ==========================================================================
    // SCROLL REVEAL (INTERSECTION OBSERVER)
    // ==========================================================================
    function initScrollReveal() {
        state.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (state.prefersReducedMotion) {
            $$(SELECTORS.revealElements).forEach(el => {
                el.classList.add(CLASSES.revealVisible);
            });
            return;
        }

        const revealElements = $$(SELECTORS.revealElements);
        if (!revealElements.length) return;

        const options = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        };

        state.revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const delay = element.dataset.revealDelay ? parseInt(element.dataset.revealDelay, 10) : 0;
                    setTimeout(() => {
                        element.classList.add(CLASSES.revealVisible);
                    }, delay);
                    state.revealObserver.unobserve(element);
                }
            });
        }, options);

        revealElements.forEach(el => state.revealObserver.observe(el));
    }

    // ==========================================================================
    // SMOOTH SCROLL PARA ANCLAS
    // ==========================================================================
    function initSmoothScroll() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;

            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = $(href);
            if (!target) return;

            e.preventDefault();

            const sidebarWidth = state.isMobile ? 0 : 
                (state.sidebar?.classList.contains(CLASSES.sidebarCollapsed) ? 72 : 260);
            
            const targetPosition = target.getBoundingClientRect().top + window.scrollY;

            window.scrollTo({
                top: targetPosition,
                behavior: state.prefersReducedMotion ? 'auto' : 'smooth'
            });

            history.pushState(null, '', href);
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        });
    }

    // ==========================================================================
    // HEADER SCROLL EFFECT (para compatibilidad si se usa)
    // ==========================================================================
    function initHeaderScroll() {
        // Ya no hay header fijo, pero mantenemos la función por compatibilidad
    }

    // ==========================================================================
    // MICRO-INTERACCIONES
    // ==========================================================================
    function initMicroInteractions() {
        if (state.prefersReducedMotion) return;

        const buttons = $$('.btn');

        buttons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: currentColor;
                    opacity: 0.3;
                    border-radius: 50%;
                    transform: translate(-50%, -50%) scale(0);
                    left: ${x}px;
                    top: ${y}px;
                    pointer-events: none;
                    animation: ripple 0.4s ease-out forwards;
                `;

                const computedStyle = getComputedStyle(this);
                if (computedStyle.position === 'static') {
                    this.style.position = 'relative';
                    this.style.overflow = 'hidden';
                }

                this.appendChild(ripple);
                ripple.addEventListener('animationend', () => ripple.remove());
            });
        });

        if (!document.getElementById('ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: translate(-50%, -50%) scale(50);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // ==========================================================================
    // THEME OBSERVER (preparado para futuro dark mode)
    // ==========================================================================
    function initThemeObserver() {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener?.('change', (e) => {
            console.log('[SantDiet] Tema del sistema:', e.matches ? 'oscuro' : 'claro');
        });
    }

    // ==========================================================================
    // LAZY LOADING IMÁGENES (preparado)
    // ==========================================================================
    function initLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) return;

        const images = $$('img[data-src]');
        if (!images.length) return;

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // ==========================================================================
    // INICIALIZACIÓN PRINCIPAL
    // ==========================================================================
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        console.log('[SantDiet] Inicializando aplicación...');

        initSidebar();
        initActiveLinkHighlighting();
        initScrollReveal();
        initSmoothScroll();
        initHeaderScroll();
        initMicroInteractions();
        initThemeObserver();
        initLazyLoading();

        document.body.classList.add('is-loaded');
        console.log('[SantDiet] Aplicación inicializada correctamente');
    }

    // ==========================================================================
    // API PÚBLICA
    // ==========================================================================
    window.SantDiet = {
        refreshReveal: () => {
            if (state.revealObserver) {
                $$(SELECTORS.revealElements).forEach(el => {
                    if (!el.classList.contains(CLASSES.revealVisible)) {
                        state.revealObserver.observe(el);
                    }
                });
            }
        },
        toggleSidebar: () => {
            if (state.sidebarToggle && !state.isMobile) {
                state.sidebarToggle.click();
            }
        },
        closeMobileSidebar: () => {
            if (state.isMobile) {
                state.sidebar.classList.remove(CLASSES.sidebarOpen);
                state.sidebarOverlay.classList.remove(CLASSES.overlayVisible);
                document.body.style.overflow = '';
            }
        },
        catalog: {
            filter: (category) => {
                const btn = $(`[data-category="${category}"]`);
                if (btn) btn.click();
            },
            addProduct: (productData) => {
                console.log('[SantDiet] addProduct llamado:', productData);
            }
        }
    };

    init();
})();