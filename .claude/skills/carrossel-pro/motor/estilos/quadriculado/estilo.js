/* QUADRICULADO: ajustes que o CSS sozinho não resolve. */
(function () {
  const A = window.A;
  const q = (s) => Array.from(document.querySelectorAll(s));

  // mede com o número FINAL na tela (a contagem começa em 0 e cresceria depois)
  function comFinal(el, fn) {
    const c = el.querySelector(".cont[data-ate]");
    if (!c) return fn();
    const velho = c.textContent, casas = +(c.dataset.casas || 0);
    c.textContent = (+c.dataset.ate).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
    fn();
    c.textContent = velho;
  }
  // número e "Comenta PALAVRA" nunca passam da largura do palco
  function encaixa(sel, folga, trava) {
    const palco = document.querySelector(".palco");
    if (!palco) return;
    const lim = palco.clientWidth - (folga || 0);
    q(sel).forEach((el) => comFinal(el, () => {
      el.style.minWidth = "";
      for (let k = 0; k < 30 && (el.scrollWidth > el.clientWidth + 1 || el.offsetWidth > lim); k++) {
        el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * 0.95 + "px";
      }
      // o bloco do número fica do tamanho final desde o quadro 0 (não cresce enquanto conta)
      if (trava) el.style.minWidth = el.offsetWidth + "px";
    }));
  }
  const cabe0 = A.cabe;
  A.cabe = () => { encaixa(".num-grande", 40, true); encaixa(".cta-linha"); cabe0(); };

  // o motor só anima o riscado na capa e no antes/depois; aqui ele risca também na lista, no texto e no chat
  function riscaSobra(tl) {
    q(".palco .rl").forEach((rl) => {
      if (tl.getTweensOf(rl).length) return;
      const pai = rl.closest(".it, .p, .sub, .msg, .jan-resp, .dm");
      const tw = pai ? tl.getTweensOf(pai)[0] : null;
      tl.to(rl, { scaleX: 1, duration: 0.28, ease: "power3.out" }, tw ? tw.startTime() + 0.5 : 0.3);
    });
  }

  // o bloco do número e a mídia da capa balançam de leve, como o bloco 3D da referência
  window.ESTILO_ANIMA = (tl, dur, A, i, tipo) => {
    riscaSobra(tl);
    const n = Math.max(1, Math.floor(dur / 3) * 2 - 1);
    if (tipo === "numero") tl.fromTo("#numg", { y: 0 }, { y: -10, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: n }, 0);
    if (document.querySelector(".md-capa")) tl.fromTo(".md-capa", { y: 0 }, { y: -8, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: n }, 0);
  };
})();
