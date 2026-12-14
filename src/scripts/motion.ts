import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export { gsap, ScrollTrigger, SplitText };

let started = false;

export function initMotion() {
  if (started) return;
  started = true;

  if (!reduced) {
    // Scroll suave con algo de inercia: hace que los planos de cámara se sientan rodados, no saltados.
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    (window as unknown as { lenis: Lenis }).lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href')!;
        if (id.length < 2) return;
        const el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        const barra = document.querySelector<HTMLElement>('[data-saltos]')?.offsetHeight ?? 0;
        lenis.scrollTo(el as HTMLElement, { offset: -(barra + 24) });
      }),
    );
  }

  // Rótulos: la tipografía se comprime al entrar, como un letrero que se ajusta a su marco.
  document.querySelectorAll<HTMLElement>('[data-rotulo]').forEach((el) => {
    if (reduced) return;
    gsap.fromTo(
      el,
      { fontStretch: '125%', opacity: 0.2 },
      {
        fontStretch: '62%',
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 45%', scrub: 0.6 },
      },
    );
  });

  // Fotos con profundidad: se desplazan más despacio que la página dentro de su marco.
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    if (reduced) return;
    const amt = Number(el.dataset.parallax || 12);
    gsap.fromTo(
      el,
      { yPercent: -amt },
      {
        yPercent: amt,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
