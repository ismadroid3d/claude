/* MESA: reorganiza a lâmina e põe as peças do estilo. Roda depois do motor.js e antes da timeline.
   - .cabeca = a fita do título (em cima); .folha = o papel branco com o conteúdo, a bolha do rótulo e os adesivos.
   - a capa não tem folha: o título vira faixas de fita por cima do caderno da foto.
   Nada aqui usa relógio nem sorteio: tudo sai do número da lâmina. */
(function () {
  const root = document.getElementById("root");
  const palco = document.querySelector(".palco");
  if (!root || !palco) return;
  const tipo = (root.className.match(/\bt-(\w+)/) || [])[1] || "texto";
  const i = +((root.className.match(/\bn(\d+)/) || [])[1] || 1) - 1;
  const el = (tag, cls) => { const e = document.createElement(tag); e.className = cls; return e; };

  // nota entre parênteses, como a bolha da referência
  const parenteses = (alvo) => {
    if (!alvo || /^\s*\(/.test(alvo.textContent)) return;
    alvo.insertBefore(document.createTextNode("("), alvo.firstChild);
    alvo.appendChild(document.createTextNode(")"));
  };

  // adesivos por tipo de lâmina (canto de cima à esquerda, canto de baixo à direita); o número da lâmina gira a lista
  const ADES = {
    texto: ["lampada", "coracao", "rabisco", "sorriso"],
    lista: ["bloco_notas", "cronometro", "raio", "coroa"],
    prompt: ["cursor", "varinha", "lampada", "nuvem_upload"],
    chat: ["balao_coracao", "sorriso", "cursor", "coracao_cheio"],
    antes_depois: ["tesoura", "raio", "varinha", "play"],
    midia: ["play", "coracao_cheio", "celular_gravando", "raio"],
    numero: ["coroa", "despertador", "raio", "cronometro"],
    cta: ["balao_coracao", "coracao", "cursor", "coracao_cheio"],
  };
  const GIROS = [-7, 9, -11, 6, -5, 10, -8, 7];
  const adesivo = (pai, nome, cls, k) => {
    const a = el("div", "adesivo flutua " + cls);
    a.style.backgroundImage = `url("assets/ad_${nome}.png")`;
    a.dataset.r = GIROS[(i + k) % GIROS.length];
    a.setAttribute("data-layout-ignore", "");
    pai.appendChild(a);
    return a;
  };

  if (tipo === "capa") {
    // cada linha do título vira faixas de fita (uma por linha que a quebra cria)
    palco.querySelectorAll(".tit-capa .ln").forEach((ln) => {
      const fx = el("span", "fx");
      while (ln.firstChild) fx.appendChild(ln.firstChild);
      ln.appendChild(fx);
    });
    parenteses(palco.querySelector(".sub"));
    parenteses(palco.querySelector(".rot span"));
    adesivo(root, "varinha", "cp-varinha", 0);
    adesivo(root, "raio", "cp-raio", 1);
    adesivo(root, "arrasta", "cp-arrasta", 2).dataset.r = -4;
  } else if (tipo === "tela_cheia") {
    // tela cheia: sem folha; o título vira faixas de fita e o rótulo vira bolha, por cima do vídeo
    palco.querySelectorAll(".tc-cartao .tit .ln").forEach((ln) => {
      const fx = el("span", "fx");
      while (ln.firstChild) fx.appendChild(ln.firstChild);
      ln.appendChild(fx);
    });
    parenteses(palco.querySelector(".tc-cartao .rot span"));
  } else {
    const tit = palco.querySelector(":scope > .tit");
    const rot = palco.querySelector(":scope > .rot");
    const folha = el("div", "folha");
    folha.style.setProperty("--giro", [-0.6, 0.5, -0.4, 0.7, -0.7, 0.4][i % 6] + "deg");
    if (tipo === "numero") {
      while (palco.firstChild) folha.appendChild(palco.firstChild);
    } else {
      const cab = el("div", "cabeca");
      if (tit) cab.appendChild(tit);
      while (palco.firstChild) folha.appendChild(palco.firstChild);
      if (tit) palco.appendChild(cab);
      else root.classList.add("sem-tit");
      if (rot) folha.insertBefore(rot, folha.firstChild);
    }
    palco.appendChild(folha);
    if (rot) parenteses(rot.querySelector("span"));
    if (tipo === "cta") parenteses(folha.querySelector(":scope > .txt .p"));
    const lista = ADES[tipo] || ADES.texto;
    adesivo(folha, lista[i % 4], "sup", 0);
    adesivo(folha, lista[(i + 1) % 4], "inf", 1);
  }

  // o destaque e o risco ficam por cima da letra de propósito (o check do HyperFrames aceita com esta marca)
  document.querySelectorAll(".db, .rl").forEach((e) => {
    const bloco = e.closest(".tit, .txt, .cta-linha, .msg, .it, .jan-resp, .dm, .ad-num, .sub, .rot") || e.parentNode;
    [bloco, ...bloco.querySelectorAll("*")].forEach((x) => x.setAttribute("data-layout-allow-occlusion", ""));
  });

  // ícone da IA: laranja do Claude ou preto do ChatGPT
  if (Array.from(document.querySelectorAll(".jan-nome, .chat-topo span")).some((e) => /chatgpt/i.test(e.textContent))) root.classList.add("ia-gpt");

  const A = window.A;
  // a folha embrulha o conteúdo: ".palco > .txt" do motor passa a ser ".palco .folha > .txt"
  const trad = (s) => (typeof s === "string" ? s.replace(/\.palco > \.txt/g, ".palco .folha > .txt") : s);
  Object.keys(A).forEach((k) => {
    const f = A[k];
    if (typeof f === "function" && k !== "cabe") A[k] = (...args) => f(...args.map(trad));
  });

  // balanço liso dos adesivos (ciclo de ~4 s como a referência), fechando o laço sem salto
  A.flutua = (tl, s, t, d) => {
    document.querySelectorAll(s).forEach((e, k) => {
      const n = Math.max(1, Math.round(d / 4));
      const base = +(e.dataset.r || 0), fase = k * 1.7, amp = 3.2, sobe = 4;
      const o = { p: 0 };
      const pinta = () => {
        const a = 2 * Math.PI * n * o.p + fase;
        e.style.transform = `translateY(${(sobe * Math.sin(a + Math.PI / 2)).toFixed(2)}px) rotate(${(base + amp * Math.sin(a)).toFixed(2)}deg)`;
      };
      pinta();
      tl.to(o, { p: 1, duration: d, ease: "none", onUpdate: pinta }, 0);
    });
  };

  // cabe: encolhe o texto até o conteúdo caber dentro da folha (com a margem do papel) e o palco caber na tela
  const W = document.documentElement.clientWidth || 1080;
  const fluxo = (pai) => Array.from(pai.children).filter((c) => !c.classList.contains("adesivo") && getComputedStyle(c).position !== "absolute");
  const estoura = () => {
    const folha = palco.querySelector(".folha");
    if (folha) {
      const cs = getComputedStyle(folha);
      const filhos = fluxo(folha);
      if (filhos.length) {
        const topo = Math.min(...filhos.map((c) => c.offsetTop));
        const fim = Math.max(...filhos.map((c) => c.offsetTop + c.offsetHeight));
        if (topo < parseFloat(cs.paddingTop) - 1 || fim > folha.clientHeight - parseFloat(cs.paddingBottom) + 1) return true;
      }
    }
    const kids = fluxo(palco);
    if (!kids.length) return false;
    const fim = Math.max(...kids.map((c) => c.offsetTop + c.offsetHeight));
    const ini = Math.min(...kids.map((c) => c.offsetTop));
    return ini < -1 || fim > palco.clientHeight + 1;
  };
  const aperta = () => {
    // a fita fica do tamanho da linha mais comprida (o text-wrap: balance deixa sobra dos lados)
    document.querySelectorAll(".palco .tit:not(.tit-capa), .cta-linha").forEach((f) => {
      f.style.width = "";
      let L = 1e9, R = -1e9;
      const tw = document.createTreeWalker(f, NodeFilter.SHOW_TEXT);
      for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        if (!n.textContent.trim()) continue;
        const r = document.createRange();
        r.selectNodeContents(n);
        for (const b of r.getClientRects()) { if (b.width > 1) { L = Math.min(L, b.left); R = Math.max(R, b.right); } }
      }
      const cs = getComputedStyle(f);
      const w = R - L + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 4;
      if (R > L && w < f.offsetWidth - 4) f.style.width = Math.ceil(w) + "px";
    });
    // bolhas nunca encostam na borda da tela
    document.querySelectorAll(".rot, .sub").forEach((b) => {
      const r = b.getBoundingClientRect();
      if (r.right > W - 22) b.style.marginRight = (r.right - (W - 22)) + "px";
    });
  };
  A.cabe = () => {
    const alvos = Array.from(document.querySelectorAll(".palco .tit, .palco .folha .txt, .palco .lista, .palco .msg .bolha, .palco .jan-txt"));
    // sempre parte do tamanho original: o cabe roda mais de uma vez (antes e depois das fontes) e nunca pode encolher em dobro
    alvos.forEach((e) => { if (e.dataset.fs0 === undefined) e.dataset.fs0 = e.style.fontSize || ""; e.style.fontSize = e.dataset.fs0; });
    for (let passo = 0; passo < 16 && estoura(); passo++) {
      alvos.forEach((e) => { e.style.fontSize = parseFloat(getComputedStyle(e).fontSize) * 0.95 + "px"; });
    }
    aperta();
  };

  // as fontes carregam sob demanda: força o carregamento de todas e só libera o render depois do cabe com a letra certa
  const pronto = Promise.all(Array.from(document.fonts || []).map((f) => f.load().catch(() => null)))
    .then(() => (document.fonts ? document.fonts.ready : null))
    .then(() => window.A.cabe())
    .catch(() => window.A.cabe());
  window.__hf = window.__hf || {};
  window.__hf.buildReady = window.__hf.buildReady || {};
  window.__hf.buildReady["estilo-mesa"] = pronto;
})();
