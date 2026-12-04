/* NOTURNO: entradas com leve desfoque, degradê contínuo no destaque, brilho passando e o brilho roxo do fundo respirando. */
(function () {
  const A = window.A;
  const E = Object.assign({ entra: "power3.out", sobe: 26 }, window.ESTILO || {});
  const q = (s) => Array.from(document.querySelectorAll(s));
  const root = document.getElementById("root");

  // nome da IA (Claude ou ChatGPT) no rótulo mono das respostas do chat
  const nome = document.querySelector(".jan-nome, .chat-topo span:last-child");
  if (nome && root) root.style.setProperty("--ia-nome", JSON.stringify(nome.textContent.trim().toUpperCase()));

  // o degradê do destaque é recortado na letra (fundo transparente): a sobreposição com a linha de cima é de propósito
  q(".palco .dest .dt, .cta-t, .num-grande, .ad-para").forEach((e) => e.setAttribute("data-layout-allow-occlusion", ""));

  // entradas com desfoque, como a referência
  A.surge = (tl, s, t, st) => q(s).length && tl.fromTo(s, { opacity: 0, y: E.sobe, filter: "blur(10px)" },
    { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.65, ease: E.entra, stagger: st || 0 }, t);
  A.desliza = (tl, s, t, dx) => q(s).length && tl.fromTo(s, { opacity: 0, x: dx || 60, filter: "blur(8px)" },
    { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.55, ease: E.entra }, t);

  // mede com o número FINAL na tela (a contagem começa em 0 e cresceria depois)
  function comFinal(el, fn) {
    const c = el.querySelector(".cont[data-ate]");
    if (!c) return fn();
    const velho = c.textContent, casas = +(c.dataset.casas || 0);
    c.textContent = (+c.dataset.ate).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
    fn();
    c.textContent = velho;
  }
  // palavra gigante do "Comenta" e número grande nunca passam da largura do palco
  function encaixa(sel) {
    const palco = document.querySelector(".palco");
    if (!palco) return;
    const lim = palco.clientWidth;
    q(sel).forEach((el) => comFinal(el, () => {
      for (let k = 0; k < 30 && (el.scrollWidth > el.clientWidth + 1 || el.offsetWidth > lim); k++) {
        el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * 0.95 + "px";
      }
    }));
  }

  // o motor só anima o riscado na capa e no antes/depois; aqui ele risca também na lista, no texto e no chat
  function riscaSobra(tl) {
    q(".palco .rl").forEach((rl) => {
      if (tl.getTweensOf(rl).length) return;
      const pai = rl.closest(".it, .p, .sub, .msg, .jan-resp, .dm");
      const tw = pai ? tl.getTweensOf(pai)[0] : null;
      tl.to(rl, { scaleX: 1, duration: 0.28, ease: "power3.out" }, tw ? tw.startTime() + 0.5 : 0.3);
    });
  }

  // o degradê atravessa o destaque inteiro (não recomeça em cada palavra) e ganha uma faixa de brilho que passa
  function degrade() {
    q(".palco .dest").forEach((d) => {
      const dts = Array.from(d.querySelectorAll(".dt"));
      const ws = dts.map((e) => e.getBoundingClientRect().width);
      const W = ws.reduce((a, b) => a + b, 0) || 1;
      let o = 0;
      dts.forEach((e, k) => {
        const B = parseFloat(getComputedStyle(e).fontSize) * 1.1;
        e.style.backgroundImage = "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.92) 50%, rgba(255,255,255,0) 100%), var(--grad)";
        e.style.backgroundRepeat = "no-repeat";
        e.style.backgroundSize = `${B}px 100%, ${W}px 100%`;
        e.style.backgroundPosition = `calc(var(--sx) * ${W + B}px - ${B + o}px) 0, ${-o}px 0`;
        o += ws[k];
      });
    });
  }

  const cabe0 = A.cabe;
  A.cabe = () => { encaixa(".cta-pal"); encaixa(".num-grande"); cabe0(); degrade(); };

  window.ESTILO_ANIMA = (tl, dur, A, i, tipo) => {
    riscaSobra(tl);
    // brilho do fundo respira e volta pro lugar no fim (o laço fica limpo)
    tl.fromTo(".brilho", { x: 0, y: 0, scale: 1 }, { x: -70, y: -50, scale: 1.1, duration: dur / 2, ease: "sine.inOut", yoyo: true, repeat: 1 }, 0);
    // faixa de brilho atravessando o destaque do título
    if (document.querySelector(".palco .dest")) {
      const t = tipo === "numero" ? 2.1 : (tipo === "cta" ? 1.1 : 0.4);
      tl.fromTo(root, { "--sx": 0 }, { "--sx": 1, duration: 1.2, ease: "power2.inOut" }, t);
    }
    // a barra em degradê da resposta da IA enche logo depois que a resposta aparece ("renderizou")
    if (tipo === "chat") q(".msg.ia .bolha:not(.pontos)").forEach((b) => {
      const tw = tl.getTweensOf(b)[0];
      const t0 = tw ? tw.startTime() + 0.25 : 1;
      tl.fromTo(b, { "--barra": 0 }, { "--barra": 1, duration: 0.9, ease: "power2.inOut" }, t0);
    });
    // a palavra do "Comenta" e o número também ganham o brilho
    if (tipo === "cta" || tipo === "numero") {
      const alvo = tipo === "cta" ? ".cta-t" : "#numg";
      const el = document.querySelector(alvo);
      if (el) {
        el.style.backgroundImage = "linear-gradient(100deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.9) 50%, rgba(255,255,255,0) 100%), var(--grad)";
        el.style.backgroundRepeat = "no-repeat";
        el.style.backgroundSize = "35% 100%, 100% 100%";
        el.style.backgroundPosition = "calc(var(--sy) * 208% - 54%) 0, 0 0";
        tl.fromTo(root, { "--sy": 0 }, { "--sy": 1, duration: 1.1, ease: "power2.inOut" }, tipo === "cta" ? 0.5 : 1.75);
      }
    }
  };
})();
