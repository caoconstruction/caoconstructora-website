/**
 * Auto-cycling gallery con soporte de click manual en dots.
 *
 * Reutilizable entre ProjectsSection y la sección de servicios de index.astro.
 * Cada "panel" es un contenedor independiente que cicla sus propias imágenes.
 *
 * El módulo gestiona tanto el ciclo automático como los clicks en los dots,
 * por lo que los handlers manuales en cada página NO deben duplicar esa lógica.
 *
 * @param containerSelector  - Selector del contenedor (ej. ".image-area", ".svc-image-area")
 * @param imgSelector        - Selector de las imágenes dentro del contenedor
 * @param hiddenClass        - Clase que oculta una imagen inactiva
 * @param enteringClass      - Clase de animación al mostrar una imagen
 * @param dotSelector        - Selector de los dots indicadores (dentro del contenedor)
 * @param activeDotClass     - Clase que marca el dot activo
 * @param dotIdxAttr         - Atributo data del dot que indica su índice (default "dotIdx")
 * @param interval           - Milisegundos entre cambios de imagen (default 3500)
 */
export interface AutoGalleryConfig {
  containerSelector: string;
  imgSelector: string;
  hiddenClass: string;
  enteringClass: string;
  dotSelector: string;
  activeDotClass: string;
  dotIdxAttr?: string;
  interval?: number;
}

export function initAutoGallery(config: AutoGalleryConfig): void {
  const {
    containerSelector,
    imgSelector,
    hiddenClass,
    enteringClass,
    dotSelector,
    activeDotClass,
    dotIdxAttr = "dotIdx",
    interval = 3500,
  } = config;

  // Respetar preferencia de movimiento reducido
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const containers = document.querySelectorAll<HTMLElement>(containerSelector);

  containers.forEach((container) => {
    const images = container.querySelectorAll<HTMLImageElement>(imgSelector);
    const dots   = container.querySelectorAll<HTMLButtonElement>(dotSelector);

    // Necesitamos al menos 2 imágenes para que el ciclo tenga sentido
    if (images.length < 2) return;

    let currentIdx = 0;
    let timerId: ReturnType<typeof setInterval> | null = null;
    let isPaused = false;
    // Rastrea qué imagen está actualmente en animación de entrada
    // para poder limpiar enteringClass antes de reutilizar el elemento.
    let enteringEl: HTMLImageElement | null = null;

    // Sincronizar el índice actual si los dots ya tienen activeDotClass al cargar
    dots.forEach((dot, i) => {
      if (dot.classList.contains(activeDotClass)) currentIdx = i;
    });

    function goTo(targetIdx: number): void {
      if (targetIdx === currentIdx) return;

      const prev = images[currentIdx];
      const next = images[targetIdx];
      if (!prev || !next) return;

      // Si hay una animación de entrada en curso en otro elemento,
      // limpiarla de inmediato antes de iniciar la siguiente transición.
      // Esto evita que enteringClass quede pegada si el usuario hace
      // click en dots rápidamente (race condition con animationend).
      if (enteringEl && enteringEl !== next) {
        enteringEl.classList.remove(enteringClass);
        enteringEl = null;
      }

      // Ocultar imagen actual
      prev.classList.add(hiddenClass);
      prev.classList.remove(enteringClass);

      // Mostrar siguiente con animación de entrada
      next.classList.remove(hiddenClass);
      next.classList.add(enteringClass);
      enteringEl = next;
      next.addEventListener(
        "animationend",
        () => {
          next.classList.remove(enteringClass);
          if (enteringEl === next) enteringEl = null;
        },
        { once: true }
      );

      // Actualizar dots
      dots.forEach((dot, i) => {
        dot.classList.toggle(activeDotClass, i === targetIdx);
      });

      currentIdx = targetIdx;
    }

    function advance(): void {
      if (isPaused) return;
      goTo((currentIdx + 1) % images.length);
    }

    function startCycle(): void {
      if (timerId !== null) return;
      timerId = setInterval(advance, interval);
    }

    function stopCycle(): void {
      if (timerId === null) return;
      clearInterval(timerId);
      timerId = null;
    }

    // Clicks manuales en dots — centraliza la lógica aquí para mantener currentIdx en sync
    dots.forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        const raw = dot.dataset[dotIdxAttr];
        if (raw === undefined) return;
        const targetIdx = parseInt(raw, 10);
        if (isNaN(targetIdx)) return;

        goTo(targetIdx);

        // Reiniciar el temporizador para que el auto-ciclo no interrumpa enseguida
        stopCycle();
        if (!isPaused) startCycle();
      });
    });

    // Pausa al hacer hover sobre el contenedor
    container.addEventListener("mouseenter", () => { isPaused = true; });
    container.addEventListener("mouseleave", () => { isPaused = false; });

    // Arrancar/pausar ciclo según visibilidad (no ciclar fuera del viewport)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCycle();
          } else {
            stopCycle();
            isPaused = false;
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(container);

    // Pausar cuando el tab pasa a segundo plano y reanudar al volver.
    // Complementa el IntersectionObserver: ese cubre "fuera del viewport",
    // este cubre "tab minimizado o en segundo plano".
    const onVisibilityChange = () => {
      if (document.hidden) {
        stopCycle();
      } else {
        // Solo reanudar si el contenedor sigue dentro del viewport
        const rect = container.getBoundingClientRect();
        const inViewport =
          rect.bottom > 0 &&
          rect.top < (window.innerHeight || document.documentElement.clientHeight);
        if (inViewport && !isPaused) startCycle();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
  });
}
