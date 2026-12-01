import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Faz os blocos de cada seção aparecerem suavemente (subindo e
 * surgindo) quando entram na tela ao rolar a página.
 *
 * - A primeira seção (topo da página) não é animada: ela já
 *   aparece com a animação de entrada da página.
 * - Grades de cartões aparecem um cartão de cada vez.
 * - Quem ativou "reduzir movimento" no sistema não vê animação.
 *
 * O visual da animação fica em src/polish.css (classe .reveal).
 */
export default function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    const mark = (el: Element, delay = 0) => {
      const node = el as HTMLElement;
      node.classList.add("reveal");
      node.style.setProperty("--reveal-delay", `${delay}ms`);
      observer.observe(node);
    };

    const isGroup = (el: Element) => {
      const display = getComputedStyle(el).display;
      return (
        (display === "grid" || display === "inline-grid") &&
        el.children.length > 1
      );
    };

    const frame = requestAnimationFrame(() => {
      const sections = document.querySelectorAll("main section");
      sections.forEach((section, index) => {
        if (index === 0) return;
        const container = section.firstElementChild;
        if (!container) return;

        const blocks = isGroup(container)
          ? [container]
          : Array.from(container.children);

        blocks.forEach((block) => {
          if (isGroup(block)) {
            Array.from(block.children).forEach((item, i) =>
              mark(item, Math.min(i, 5) * 90),
            );
          } else {
            mark(block);
          }
        });
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
