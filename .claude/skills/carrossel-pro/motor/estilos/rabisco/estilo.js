/* RABISCO: desenha à mão o que o motor monta. Roda depois do motor.js e antes da timeline.
   - caixas (janela, chat, balões, cartões, botões) ganham contorno de caneta em SVG, com 3 poses que trocam 4 vezes por
     segundo (tremidinha de stop-motion) e sombra hachurada;
   - destaque vira sublinhado de pincel (título) ou marca-texto (texto), revelado da esquerda pra direita;
   - check, setas, círculo da chamada final e tracinhos de ênfase se desenham (stroke-dashoffset).
   Nada aqui usa relógio nem sorteio: o "acaso" vem de uma semente fixa por peça. */
(function () {
  const root = document.getElementById("root");
  const palco = document.querySelector(".palco");
  if (!root || !palco) return;
  const tipo = (root.className.match(/\bt-(\w+)/) || [])[1] || "texto";
  const NS = "http://www.w3.org/2000/svg";
  const PRETO = "#1a1a1a", VERM = "#D7261E";
  const q = (s) => Array.from(document.querySelectorAll(s));

  // ---------- desenho à mão ----------
  const semente = (n) => { let s = (Math.imul(n + 1, 2654435761) >>> 0) || 7; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
  const f1 = (v) => v.toFixed(1);
  const curva = (p, fecha) => {
    const n = p.length, P = (k) => (fecha ? p[(k + n) % n] : p[Math.max(0, Math.min(n - 1, k))]);
    let d = `M${f1(p[0][0])},${f1(p[0][1])}`;
    for (let k = 0; k < (fecha ? n : n - 1); k++) {
      const a = P(k - 1), b = P(k), c = P(k + 1), e = P(k + 2);
      d += ` C${f1(b[0] + (c[0] - a[0]) / 6)},${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)},${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])},${f1(c[1])}`;
    }
    return d + (fecha ? "Z" : "");
  };
  // pontos ao longo de um retângulo arredondado (sentido horário, a partir do meio do lado de cima)
  const perimetro = (x, y, w, h, r) => {
    r = Math.min(r, w / 2, h / 2);
    const pts = [], passo = 70;
    const lado = (x1, y1, x2, y2) => { const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / passo)); for (let k = 0; k < n; k++) pts.push([x1 + ((x2 - x1) * k) / n, y1 + ((y2 - y1) * k) / n]); };
    const canto = (cx, cy, a0) => { if (r < 2) return; for (let k = 0; k < 3; k++) { const a = a0 + (k / 3) * (Math.PI / 2); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
    lado(x + w / 2, y, x + w - r, y); canto(x + w - r, y + r, -Math.PI / 2);
    lado(x + w, y + r, x + w, y + h - r); canto(x + w - r, y + h - r, 0);
    lado(x + w - r, y + h, x + r, y + h); canto(x + r, y + h - r, Math.PI / 2);
    lado(x, y + h - r, x, y + r); canto(x + r, y + r, Math.PI);
    lado(x + r, y, x + w / 2, y);
    return pts;
  };
  const treme = (pts, R, j) => pts.map((p) => [p[0] + (R() - 0.5) * 2 * j, p[1] + (R() - 0.5) * 2 * j]);
  // traço aberto que percorre uma fração do contorno começando num ponto (passa do começo, como caneta)
  const passada = (pts, R, j, de, fracao, dx, dy) => {
    const n = pts.length, k0 = Math.floor(de * n), m = Math.max(3, Math.round(n * fracao)), out = [];
    for (let k = 0; k <= m; k++) { const p = pts[(k0 + k) % n]; out.push([p[0] + dx + (R() - 0.5) * 2 * j, p[1] + dy + (R() - 0.5) * 2 * j]); }
    return curva(out, false);
  };
  const svg = (cls, w, h, pad) => {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("class", cls);
    s.setAttribute("viewBox", `0 0 ${w + 2 * pad} ${h + 2 * pad}`);
    s.setAttribute("data-layout-ignore", "");
    s.style.left = s.style.top = -pad + "px";
    s.style.width = w + 2 * pad + "px";
    s.style.height = h + 2 * pad + "px";
    return s;
  };

  // ---------- caixas com contorno à mão ----------
  const CAIXAS = [
    [".jan", { r: 34, fundo: "#F3F1EC", cor: PRETO, l: 3.6, hachura: 1 }],
    [".jan-campo", { r: 24, fundo: "#FFFFFF", cor: "#6E6E6A", l: 2.2 }],
    [".chat", { r: 34, fundo: "#F3F1EC", cor: PRETO, l: 3.6, hachura: 1 }],
    [".msg.eu .bolha", { r: 24, fundo: "#2F86E8", cor: "#17509E", l: 2.6 }],
    [".msg.ia .bolha", { r: 24, fundo: "#FFFFFF", cor: "#7A7A76", l: 2.2 }],
    [".anexo", { r: 16, fundo: "#FFFFFF", cor: "#5A5A56", l: 2 }],
    [".ad-card", { r: 26, fundo: "#FFFFFF", cor: PRETO, l: 3.4, hachura: 1 }],
    [".ad-rot", { r: 99, fundo: "#232323", cor: PRETO, l: 2 }],
    [".ad-meio", { r: 99, fundo: "#FFFFFF", cor: PRETO, l: 3 }],
    [".enviar", { r: 99, fundo: VERM, cor: PRETO, l: 2.6 }],
    [".cm-campo", { r: 99, fundo: "#FFFFFF", cor: "#55554F", l: 2.4, hachura: 1 }],
    [".dm", { r: 28, fundo: "#FFFFFF", cor: PRETO, l: 3.2, hachura: 1 }],
    [".dm-ic", { r: 99, fundo: PRETO, cor: PRETO, l: 2 }],
  ];
  let nCaixa = 0;
  const contorna = (el, o) => {
    el.querySelectorAll(":scope > .contorno").forEach((x) => x.remove());
    const w = el.offsetWidth, h = el.offsetHeight;
    if (w < 4 || h < 4) return;
    const pad = 22, id = nCaixa++;
    const s = svg("contorno", w, h, pad);
    let html = "";
    if (o.hachura) {
      const R = semente(id * 31 + 5);
      html += `<defs><pattern id="hach${id}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">` +
        `<line x1="0" y1="0" x2="0" y2="9" stroke="#3a3a3a" stroke-width="1.9" opacity="0.5"/></pattern></defs>` +
        `<path d="${curva(treme(perimetro(pad + 10, pad + 12, w, h, o.r), R, 1.6), true)}" fill="url(#hach${id})"/>`;
    }
    for (let p = 0; p < 3; p++) {
      const R = semente(id * 97 + p * 13 + 1), base = perimetro(pad, pad, w, h, o.r);
      html += `<g class="pose pose${p}">` +
        `<path d="${curva(treme(base, R, 1.1), true)}" fill="${o.fundo}"/>` +
        `<path d="${passada(base, R, 1.9, 0.02 + 0.06 * p, 1.05, 0, 0)}" fill="none" stroke="${o.cor}" stroke-width="${o.l}" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<path d="${passada(base, R, 2.6, 0.4 + 0.1 * p, 0.72, 1.6, 2)}" fill="none" stroke="${o.cor}" stroke-width="${(o.l * 0.48).toFixed(1)}" stroke-linecap="round" opacity="0.75"/>` +
        `</g>`;
    }
    s.innerHTML = html;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.insertBefore(s, el.firstChild);
  };
  CAIXAS.forEach(([sel]) => q(sel).forEach((el) => el.classList.add("rb")));
  const desenhaCaixas = () => { nCaixa = 0; CAIXAS.forEach(([sel, o]) => q(sel).forEach((el) => contorna(el, o))); };

  // ---------- peças que se desenham (criadas já, pra timeline achar) ----------
  const traco = (d, extra) => `<path pathLength="1" d="${d}" ${extra || ""}/>`;
  // seta à mão (rodapé, rótulo, antes e depois)
  q(".seta").forEach((s) => {
    s.setAttribute("viewBox", "0 0 40 30");
    s.innerHTML = '<path d="M3,16 C11,13 21,16 33,13.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M24,5 C27,8.5 31,11.5 34.5,13.5 C30.5,16.5 27,20.5 24.5,25" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
  });
  // check: caixinha à mão + visto vermelho (o motor desenha o .ck-p)
  q(".mk-check svg.ck").forEach((s, k) => {
    const R = semente(500 + k);
    s.setAttribute("viewBox", "0 0 40 40");
    const caixa = passada(perimetro(3, 5, 33, 31, 6), R, 1.2, 0.05, 1.04, 0, 0);
    s.innerHTML = `<path class="ck-box" d="${caixa}"/><path class="ck-p" pathLength="1" d="M8,20 C11,23.5 14,27.5 16.5,31.5 C21,21 28,11 39,1"/>`;
  });
  // círculo vermelho em volta da palavra da chamada final (duas voltas, como caneta)
  const pal = document.querySelector(".cta-pal");
  if (pal) {
    const c = document.createElementNS(NS, "svg");
    c.setAttribute("class", "circulo");
    c.setAttribute("viewBox", "0 0 400 160");
    c.setAttribute("preserveAspectRatio", "none");
    c.setAttribute("data-layout-ignore", "");
    c.innerHTML = traco("M318,22 C262,4 120,4 52,30 C8,47 4,104 52,128 C116,160 300,158 360,126 C402,104 398,46 340,24 C300,10 240,6 196,8") +
      traco("M84,18 C150,2 290,6 350,36 C392,58 380,120 318,140 C246,162 98,156 40,120 C8,98 20,56 70,34");
    pal.insertBefore(c, pal.firstChild);
  }
  // tracinhos de ênfase (os três riscos que saem do lado)
  const enfeite = (pai, lado, css) => {
    const e = document.createElementNS(NS, "svg");
    e.setAttribute("class", "enfeite " + lado);
    e.setAttribute("viewBox", "0 0 74 96");
    e.setAttribute("data-layout-ignore", "");
    const d = lado === "esq" ? ["M66,24 L28,6", "M68,50 L18,48", "M66,76 L30,92"] : ["M8,24 L46,6", "M6,50 L56,48", "M8,76 L44,92"];
    e.innerHTML = d.map((x) => traco(x)).join("");
    Object.assign(e.style, css);
    if (getComputedStyle(pai).position === "static") pai.style.position = "relative";
    pai.appendChild(e);
  };
  const cta = document.querySelector(".cta-linha");
  if (cta) { enfeite(cta, "esq", { left: "-118px", top: "34%" }); enfeite(cta, "dir", { right: "-118px", top: "34%" }); }
  // capa: tracinhos do lado da palavra em destaque (posição acertada no cabe) e seta enrolada pro "arrasta"
  const capaDest = q(".tit-capa .dest").pop();
  if (capaDest) enfeite(root, "dir", { left: "0px", top: "0px", visibility: "hidden" });
  if (tipo === "capa" && document.querySelector(".rod .arrasta")) {
    const sc = document.createElementNS(NS, "svg");
    sc.setAttribute("class", "seta-capa");
    sc.setAttribute("viewBox", "0 0 250 150");
    sc.setAttribute("data-layout-ignore", "");
    sc.innerHTML = traco("M8,18 C40,4 92,10 104,40 C114,66 84,86 66,70 C48,54 76,26 112,40 C160,58 196,96 226,124") +
      traco("M198,126 C208,126 220,126 230,128 C228,116 226,106 224,96");
    root.appendChild(sc);
  }
  const num = document.querySelector(".num-grande");
  if (num) { enfeite(num, "esq", { left: "-96px", top: "26%" }); enfeite(num, "dir", { right: "-96px", top: "26%" }); }

  // o risco e o destaque ficam por cima/por baixo da letra de propósito (marca pro check do HyperFrames)
  q(".rl, .db").forEach((e) => {
    const bloco = e.closest(".tit, .txt, .cta-linha, .msg, .it, .jan-resp, .dm, .ad-num, .sub") || e.parentNode;
    [bloco, ...bloco.querySelectorAll("*")].forEach((x) => x.setAttribute("data-layout-allow-occlusion", ""));
  });
  if (q(".jan-nome, .chat-topo span").some((e) => /chatgpt/i.test(e.textContent))) root.classList.add("ia-gpt");

  // ---------- animação: revelar (em vez de esticar), desenhar e tremer ----------
  const A = window.A;
  const FECHA = "inset(-80% 100% -80% -4%)", ABRE = "inset(-80% -4% -80% -4%)";
  A.zeraX = (s) => q(s).length && gsap.set(s, { clipPath: FECHA, scaleX: 1 });
  A.recolhe = (tl, s, t) => q(s).length && tl.to(s, { clipPath: FECHA, duration: 0.26, ease: "power2.in" }, t);
  A.risca = (tl, s, t) => q(s).length && tl.fromTo(s, { clipPath: FECHA }, { clipPath: ABRE, duration: 0.32, ease: "power1.inOut", stagger: 0.18 }, t);
  const desenha = (tl, alvos, t, d, st) => alvos.length && tl.fromTo(alvos, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: d, ease: "power1.inOut", stagger: st || 0 }, t);
  const marcaOrig = (tl, s, t, d) => q(s).length && tl.fromTo(s, { clipPath: FECHA }, { clipPath: ABRE, duration: d || 0.5, ease: "power1.inOut", stagger: 0.2 }, t);
  A.marca = (tl, s, t, d) => {
    if (/cta-db/.test(s)) {
      desenha(tl, q(".circulo path"), t, 0.55, 0.3);
      desenha(tl, q(".cta-linha .enfeite path"), t + 0.75, 0.16, 0.07);
      return;
    }
    marcaOrig(tl, s, t, d);
  };

  window.ESTILO_ANIMA = (tl, dur) => {
    // tremidinha de stop-motion nos contornos: 3 poses, 4 por segundo
    for (let k = 1, t = 0.25; t < dur - 0.05; k++, t += 0.25) tl.set(root, { attr: { "data-pose": String(k % 3) } }, t);
    tl.set(root, { attr: { "data-pose": "0" } }, Math.max(0, dur - 0.04));
    // tracinhos da capa e do número
    const tempo = tipo === "numero" ? 1.85 : 0.9;
    desenha(tl, q(".num-grande .enfeite path"), tempo, 0.16, 0.06);
    desenha(tl, q("#root > .enfeite path"), 1.0, 0.16, 0.06);
    const sc = q(".seta-capa path");
    if (sc.length) { desenha(tl, sc.slice(0, 1), 1.5, 0.7); desenha(tl, sc.slice(1), 2.2, 0.18); }
    // tudo que se desenhou se apaga no fim pra o laço recomeçar limpo
    const feitos = q(".circulo path, .enfeite path, .seta-capa path");
    if (feitos.length) tl.to(feitos, { strokeDashoffset: 1, duration: 0.24, ease: "power1.in" }, dur - 0.3);
  };

  // ---------- cabe: encolhe o texto se estourar e (re)desenha as caixas no tamanho final ----------
  const estoura = () => {
    const kids = Array.from(palco.children).filter((c) => getComputedStyle(c).position !== "absolute");
    if (!kids.length) return false;
    const ini = Math.min(...kids.map((c) => c.offsetTop)), fim = Math.max(...kids.map((c) => c.offsetTop + c.offsetHeight));
    return ini < -1 || fim > palco.clientHeight + 1;
  };
  A.cabe = () => {
    const alvos = q(".palco .tit, .palco .txt, .palco .lista, .palco .msg .bolha, .palco .jan-txt, .palco .sub");
    // sempre parte do tamanho original: o cabe roda mais de uma vez (antes e depois das fontes) e nunca pode encolher em dobro
    alvos.forEach((e) => { if (e.dataset.fs0 === undefined) e.dataset.fs0 = e.style.fontSize || ""; e.style.fontSize = e.dataset.fs0; });
    for (let passo = 0; passo < 16 && estoura(); passo++) {
      alvos.forEach((e) => { e.style.fontSize = parseFloat(getComputedStyle(e).fontSize) * 0.95 + "px"; });
    }
    desenhaCaixas();
    // tracinhos da capa: do lado direito da última palavra em destaque
    const enf = document.querySelector("#root > .enfeite");
    if (enf && capaDest) {
      // fim da linha onde está a palavra (passa da pontuação que vem depois dela)
      const ult = capaDest.querySelectorAll(".dw"), r = (ult[ult.length - 1] || capaDest).getBoundingClientRect(), R0 = root.getBoundingClientRect();
      let fimLinha = r.right;
      const tw = document.createTreeWalker(capaDest.closest(".tit"), NodeFilter.SHOW_TEXT);
      for (let n = tw.nextNode(); n; n = tw.nextNode()) {
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const b of rg.getClientRects()) if (b.width > 1 && b.top < r.bottom - r.height * 0.3 && b.bottom > r.top + r.height * 0.3) fimLinha = Math.max(fimLinha, b.right);
      }
      const x = Math.min(fimLinha - R0.left + 6, R0.width - 84), y = r.top - R0.top + r.height * 0.5 - 70;
      Object.assign(enf.style, { left: x + "px", top: y + "px", visibility: "visible", rotate: "-14deg" });
    }
  };

  // as fontes carregam sob demanda: força o carregamento de todas e só libera o render depois do cabe com a letra certa
  const pronto = Promise.all(Array.from(document.fonts || []).map((f) => f.load().catch(() => null)))
    .then(() => (document.fonts ? document.fonts.ready : null))
    .then(() => window.A.cabe())
    .catch(() => window.A.cabe());
  window.__hf = window.__hf || {};
  window.__hf.buildReady = window.__hf.buildReady || {};
  window.__hf.buildReady["estilo-rabisco"] = pronto;
})();
