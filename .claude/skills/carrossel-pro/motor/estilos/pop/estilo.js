/* POP: o destaque não tem fundo; a palavra em itálico dá um pulo com giro. O palco inteiro boia de leve. */
(function () {
  const A = window.A;
  A.marca = (tl, s, t) => {
    const els = Array.from(document.querySelectorAll(s)).map((e) => e.nextElementSibling).filter(Boolean);
    if (!els.length) return;
    tl.fromTo(els, { scale: 1, rotation: 0 }, {
      keyframes: [{ scale: 1.2, rotation: -5, duration: 0.18, ease: "power2.out" }, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(3)" }],
      stagger: 0.1,
    }, t);
  };
  window.ESTILO_ANIMA = (tl, dur) => {
    const n = Math.max(1, Math.floor(dur / 3) * 2 - 1);
    tl.fromTo(".palco", { y: 0 }, { y: -10, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: n }, 0);
    tl.fromTo(".d-olhos b", { x: -6 }, { x: 8, duration: 0.5, ease: "power2.inOut", yoyo: true, repeat: Math.max(1, Math.floor(dur / 1.4)), repeatDelay: 0.9 }, 0.6);
  };
})();
