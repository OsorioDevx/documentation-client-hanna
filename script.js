/* ================================================================
   script.js — Documentação Completa | Simulador de Forças 3D
   EE6 · Mecânica · UFAM 2026.1

   Funcionalidades:
     1. Highlight do link ativo na sidebar ao rolar a página
     2. Scroll suave para âncoras internas
================================================================ */

/**
 * 1. SIDEBAR — LINK ATIVO AO ROLAR
 *
 * Observa cada .section[id] com IntersectionObserver.
 * Quando uma seção entra na zona de leitura (entre 20% e 70% da tela),
 * o link correspondente na sidebar recebe a classe "active".
 *
 * rootMargin '-20% 0px -70% 0px' faz o disparo acontecer
 * quando a seção está na faixa central da viewport,
 * evitando que múltiplos links fiquem ativos ao mesmo tempo.
 */
function initActiveNav() {
  const sections = document.querySelectorAll('.section[id]');
  const links    = document.querySelectorAll('aside a');

  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Remove "active" de todos os links
          links.forEach((l) => l.classList.remove('active'));

          // Adiciona "active" no link que corresponde à seção visível
          const activeLink = document.querySelector(
            `aside a[href="#${entry.target.id}"]`
          );
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    { rootMargin: '-20% 0px -70% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
}


/**
 * 2. SCROLL SUAVE PARA ÂNCORAS
 *
 * Intercepta cliques em todos os links internos (href="#...").
 * Em vez do salto abrupto padrão do browser, usa scrollIntoView
 * com behavior: 'smooth' para uma navegação fluida.
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id     = anchor.getAttribute('href');
      const target = document.querySelector(id);

      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}


/* ── Inicialização ── */
document.addEventListener('DOMContentLoaded', () => {
  initActiveNav();
  initSmoothScroll();
});