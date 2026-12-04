/* Biblioteca de animações das lâminas. Cada função recebe a timeline (tl), o seletor e o tempo em segundos.
   O carrossel.py escreve as chamadas na ordem certa; nada aqui depende de relógio nem de sorteio. */
(function () {
  const E = Object.assign({ entra: "power3.out", pop: "back.out(2.2)", marca: "power2.inOut", sobe: 26 }, window.ESTILO || {});
  const q = (s) => Array.from(document.querySelectorAll(s));
  const A = {};

  // estados iniciais: fora da timeline, como pede o HyperFrames
  A.esconde = (s) => q(s).length && gsap.set(s, { opacity: 0 });
  A.zeraX = (s) => q(s).length && gsap.set(s, { scaleX: 0, transformOrigin: "left center" });

  // destaque (marca-texto, sublinhado, fita): cresce da esquerda pra direita
  A.marca = (tl, s, t, d) => q(s).length && tl.to(s, { scaleX: 1, duration: d || 0.45, ease: E.marca, stagger: 0.22 }, t);
  // risco por cima da palavra
  A.risca = (tl, s, t) => q(s).length && tl.to(s, { scaleX: 1, duration: 0.26, ease: "power3.out", stagger: 0.18 }, t);
  // aparece subindo
  A.surge = (tl, s, t, st) => q(s).length && tl.fromTo(s, { opacity: 0, y: E.sobe }, { opacity: 1, y: 0, duration: 0.5, ease: E.entra, stagger: st || 0 }, t);
  // aparece crescendo
  A.pop = (tl, s, t, st) => q(s).length && tl.fromTo(s, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.42, ease: E.pop, stagger: st || 0 }, t);
  // entra deslizando de um lado (dx negativo = da esquerda)
  A.desliza = (tl, s, t, dx) => q(s).length && tl.fromTo(s, { opacity: 0, x: dx || 60 }, { opacity: 1, x: 0, duration: 0.5, ease: E.entra }, t);
  // traço SVG se desenhando (stroke-dasharray já vem no CSS)
  A.desenha = (tl, s, t, d) => q(s).length && tl.fromTo(s, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: d || 0.35, ease: "power2.out" }, t);
  // digitação: cada letra é um <i> escondido
  // digitação: cada letra é um <i class="ch"> com display none no CSS; o cursor vem logo depois e acompanha
  A.digita = (tl, s, t, d) => {
    const letras = q(s + " .dig-vivo i.ch");
    letras.forEach((el, k) => tl.set(el, { display: "inline" }, t + (d * k) / letras.length));
  };
  // número contando: data-de, data-ate, data-casas, data-milhar
  A.conta = (tl, s, t, d) => q(s).forEach((el) => {
    const de = +el.dataset.de, ate = +el.dataset.ate, casas = +(el.dataset.casas || 0);
    const fmt = (v) => v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
    const o = { v: de };
    el.textContent = fmt(de);
    tl.to(o, { v: ate, duration: d || 1.4, ease: "power2.out", onUpdate: () => (el.textContent = fmt(o.v)) }, t);
  });
  // zoom lento de foto (Ken Burns)
  A.zoom = (tl, s, t, d, ate) => q(s).length && tl.fromTo(s, { scale: 1 }, { scale: ate || 1.06, duration: d, ease: "none" }, t);
  // balanço contínuo (vai e volta), com número fixo de repetições
  A.flutua = (tl, s, t, d, amp, per) => q(s).forEach((el, i) => {
    const p = per || 2.4, n = Math.max(1, Math.floor(d / p) * 2 - 1);
    tl.fromTo(el, { y: 0, rotation: 0 }, { y: -(amp || 8), rotation: i % 2 ? 1.2 : -1.2, duration: p / 2, ease: "sine.inOut", yoyo: true, repeat: n }, t + i * 0.3);
  });
  // seta do "Arrasta" cutucando
  A.cutuca = (tl, s, t, d) => q(s).length && tl.fromTo(s, { x: 0 }, { keyframes: [{ x: 9, duration: 0.25, ease: "power2.out" }, { x: 0, duration: 0.35, ease: "power2.in" }, { x: 0, duration: 0.8 }], repeat: Math.max(0, Math.floor(d / 1.4) - 1) }, t);
  // cursor piscando
  A.pisca = (tl, s, t, d) => q(s).length && tl.fromTo(s, { opacity: 1 }, { opacity: 0, duration: 0.01, yoyo: true, repeat: Math.max(1, Math.floor(d / 0.45)), repeatDelay: 0.44 }, t);
  // aperto de botão
  A.aperta = (tl, s, t) => q(s).length && tl.fromTo(s, { scale: 1 }, { keyframes: [{ scale: 0.86, duration: 0.09 }, { scale: 1.08, duration: 0.16, ease: "power2.out" }, { scale: 1, duration: 0.2 }] }, t);
  // pulinho de destaque
  A.pulo = (tl, s, t) => q(s).length && tl.fromTo(s, { scale: 1 }, { keyframes: [{ scale: 1.12, duration: 0.16, ease: "power2.out" }, { scale: 1, duration: 0.36, ease: "back.out(3)" }] }, t);
  // bolinhas de "digitando..."
  A.pontos = (tl, s, t, d) => q(s + " b").forEach((b, i) => tl.fromTo(b, { y: 0 }, { y: -7, duration: 0.18, yoyo: true, repeat: Math.max(1, Math.floor(d / 0.36)), ease: "sine.inOut" }, t + i * 0.12));
  // saída no fim pra o laço recomeçar limpo
  A.some = (tl, s, t) => q(s).length && tl.to(s, { opacity: 0, duration: 0.28, ease: "power1.in" }, t);
  A.recolhe = (tl, s, t) => q(s).length && tl.to(s, { scaleX: 0, duration: 0.28, ease: "power2.in" }, t);

  // encolhe o texto se a lâmina estourar (texto longo demais); roda de novo quando as fontes carregam
  A.cabe = () => {
    const palco = document.querySelector(".palco");
    if (!palco) return;
    // número grande: mede com o valor final, encolhe se passar da largura e trava a largura enquanto conta
    q(".num-grande").forEach((ng) => {
      const conts = Array.from(ng.querySelectorAll(".cont[data-fim]"));
      const agora = conts.map((c) => c.textContent);
      conts.forEach((c) => { c.style.minWidth = ""; c.textContent = c.dataset.fim; });
      for (let k = 0; k < 24 && ng.scrollWidth > ng.clientWidth + 1; k++) {
        ng.style.fontSize = parseFloat(getComputedStyle(ng).fontSize) * 0.94 + "px";
      }
      conts.forEach((c, i) => {
        c.style.display = "inline-block";
        c.style.textAlign = "center";
        c.style.minWidth = c.getBoundingClientRect().width + "px";
        c.textContent = agora[i];
      });
    });
    const alvos = q(".palco .tit, .palco .txt, .palco .lista, .palco .bolha");
    // sempre parte do tamanho original: o cabe roda antes e depois das fontes e não pode encolher em dobro
    alvos.forEach((el) => { if (el.dataset.fs0 === undefined) el.dataset.fs0 = el.style.fontSize || ""; el.style.fontSize = el.dataset.fs0; });
    // encolhe só enquanto isso resolve: peça girada encostada na borda estoura uns pixels que letra menor não conserta
    const sobra = () => palco.scrollHeight - palco.clientHeight;
    for (let passo = 0; passo < 14 && sobra() > 6; passo++) {
      const antes = sobra();
      const tams = alvos.map((el) => el.style.fontSize);
      alvos.forEach((el) => {
        const fs = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = fs * 0.95 + "px";
      });
      if (antes - sobra() < 2) { alvos.forEach((el, k) => (el.style.fontSize = tams[k])); break; }
    }
    if (window.ESTILO_DEPOIS) window.ESTILO_DEPOIS();
  };

  // carrega todas as fontes, encaixa o texto e só então libera o render (o HyperFrames espera essa promessa)
  A.prepara = () => {
    window.A.cabe();
    const pronto = Promise.all(Array.from(document.fonts || []).map((f) => f.load().catch(() => null)))
      .then(() => (document.fonts ? document.fonts.ready : null))
      .then(() => window.A.cabe())
      .catch(() => window.A.cabe());
    window.__hf = window.__hf || {};
    window.__hf.buildReady = window.__hf.buildReady || {};
    window.__hf.buildReady["carrossel-motor"] = pronto;
  };

  window.A = A;
})();
