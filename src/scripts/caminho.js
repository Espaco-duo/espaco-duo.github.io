// Desenho que contorna a página conforme a rolagem, atrás do conteúdo.
// Barbearia: cano de barbeiro listrado. Salão: mecha de cabelo na cor do tom escolhido.
const tela = document.getElementById('caminho');
const secoes = tela ? [...document.querySelectorAll('main > section')].slice(1) : [];

if (secoes.length) {
  const ctx = tela.getContext('2d');
  const tema = document.documentElement.dataset.theme;
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PASSO = 6; // distância entre os pontos do caminho, em px
  let pontos = [];
  let raio = 20;
  let ponta = 0; // até onde o desenho já chegou
  let largura = 0;
  let altura = 0;

  const topoDe = (el) => el.getBoundingClientRect().top + scrollY;
  const fimDe = (el) => el.getBoundingClientRect().bottom + scrollY;

  const respiro = (el, lado) => parseFloat(getComputedStyle(el)[lado]);

  // Desce por uma margem e troca de lado no espaço entre as seções.
  function montar() {
    largura = document.documentElement.clientWidth;
    altura = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    tela.width = largura * dpr;
    tela.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const margem = (largura - document.querySelector('main .secao').clientWidth) / 2;
    raio = margem < 60 ? 6 : Math.min(22, margem * 0.2);
    const borda = margem < 60 ? raio + 2 : margem / 2;
    const lados = [largura - borda, borda];
    const curva = raio * (tema === 'salao' ? 5 : 2.8);

    const cantos = [[lados[0], topoDe(secoes[0]) - 140]];
    let lado = 0;
    for (let i = 1; i < secoes.length; i++) {
      const y = (fimDe(secoes[i - 1]) - respiro(secoes[i - 1], 'paddingBottom') + topoDe(secoes[i]) + respiro(secoes[i], 'paddingTop')) / 2;
      cantos.push([lados[lado], y], [lados[1 - lado], y]);
      lado = 1 - lado;
    }
    cantos.push([lados[lado], topoDe(document.querySelector('.rodape')) + 80]);

    // transforma os cantos em pontos igualmente espaçados, com curvas arredondadas
    const bruto = [];
    const reta = (a, b) => {
      const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / PASSO));
      for (let k = 0; k < n; k++) bruto.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
    };
    let de = cantos[0];
    for (let i = 1; i < cantos.length - 1; i++) {
      const [c, prox] = [cantos[i], cantos[i + 1]];
      const rumo = (p) => { const d = Math.hypot(p[0] - c[0], p[1] - c[1]); const r = Math.min(curva, d / 2); return [c[0] + ((p[0] - c[0]) * r) / d, c[1] + ((p[1] - c[1]) * r) / d]; };
      const [a, b] = [rumo(cantos[i - 1]), rumo(prox)];
      reta(de, a);
      const n = Math.ceil((curva * 1.6) / PASSO);
      for (let k = 0; k < n; k++) {
        const t = k / n;
        bruto.push([0, 1].map((e) => (1 - t) ** 2 * a[e] + 2 * t * (1 - t) * c[e] + t * t * b[e]));
      }
      de = b;
    }
    reta(de, cantos.at(-1));
    pontos = bruto.map(([x, y], i) => {
      const p = bruto[Math.max(0, i - 1)];
      const q = bruto[Math.min(bruto.length - 1, i + 1)];
      const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      return { x, y, nx: -(q[1] - p[1]) / d, ny: (q[0] - p[0]) / d };
    });
  }

  // primeiro ponto abaixo de uma altura da página (o caminho nunca sobe)
  const indiceEm = (y) => {
    let a = 0;
    let b = pontos.length - 1;
    while (a < b) { const m = (a + b) >> 1; if (pontos[m].y < y) a = m + 1; else b = m; }
    return a;
  };
  // ponto no lugar i, deslocado u px para o lado
  const lugar = (i, u) => {
    const a = pontos[Math.max(0, Math.min(pontos.length - 1, Math.floor(i)))];
    const b = pontos[Math.max(0, Math.min(pontos.length - 1, Math.floor(i) + 1))];
    const f = i - Math.floor(i);
    return [a.x + (b.x - a.x) * f + a.nx * u, a.y + (b.y - a.y) * f + a.ny * u - scrollY];
  };
  const linha = (de, ate, u, cor, grossura) => {
    ctx.beginPath();
    for (let i = de; i < ate; i++) ctx.lineTo(...lugar(i, u));
    ctx.lineTo(...lugar(ate, u));
    ctx.strokeStyle = cor;
    ctx.lineWidth = grossura;
    ctx.stroke();
  };

  function cano(de, ate, tempo) {
    ctx.lineJoin = 'round';
    ctx.lineCap = 'butt';
    ctx.save();
    ctx.translate(raio * 0.3, raio * 0.45);
    linha(de, ate, 0, 'rgb(0 0 0 / .35)', raio * 2.1);
    ctx.restore();
    linha(de, ate, 0, '#f7f8fc', raio * 2);

    // listras inclinadas: cada borda acompanha a volta do cilindro
    const ciclo = (raio * 5.6) / PASSO;
    const faixa = ciclo / 4;
    const giro = (tempo * 0.035) / PASSO;
    const lados = [-1, -0.8, -0.5, 0, 0.5, 0.8, 1];
    const torcer = (u) => (Math.asin(u) / Math.PI) * ciclo * 0.62;
    const prender = (i) => Math.max(de, Math.min(ate, i));
    for (let k = Math.floor((de - giro) / (ciclo / 2)) - 2; k * (ciclo / 2) + giro < ate + ciclo; k++) {
      const inicio = k * (ciclo / 2) + giro;
      ctx.beginPath();
      for (const u of lados) ctx.lineTo(...lugar(prender(inicio + torcer(u)), u * raio));
      for (const u of [...lados].reverse()) ctx.lineTo(...lugar(prender(inicio + faixa + torcer(u)), u * raio));
      ctx.fillStyle = k % 2 ? '#d8323f' : '#2459d6';
      ctx.fill();
    }

    // sombra nas beiradas e reflexo do vidro
    for (const [u, cor, g] of [[-0.86, 'rgb(5 10 35 / .38)', 0.3], [0.86, 'rgb(5 10 35 / .38)', 0.3], [-0.62, 'rgb(5 10 35 / .16)', 0.3], [0.62, 'rgb(5 10 35 / .16)', 0.3], [0.3, 'rgb(255 255 255 / .5)', 0.2]]) linha(de, ate, u * raio, cor, raio * g);

    // ponteira de metal
    const p = pontos[Math.floor(ate)];
    ctx.save();
    ctx.translate(p.x, p.y - scrollY);
    ctx.rotate(Math.atan2(-p.nx, p.ny));
    const metal = ctx.createLinearGradient(0, -raio * 1.3, 0, raio * 1.3);
    for (const [t, cor] of [[0, '#6d7690'], [0.3, '#f5f7fb'], [0.55, '#aab2c6'], [1, '#4c546d']]) metal.addColorStop(t, cor);
    ctx.fillStyle = metal;
    ctx.beginPath();
    ctx.roundRect(-raio * 0.5, -raio * 1.3, raio * 1.1, raio * 2.6, raio * 0.25);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(raio * 1.1, 0, raio * 0.78, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const abertura = document.querySelector('.abertura-salao');
  function mecha(de, ate, tempo) {
    const cor = getComputedStyle(abertura).getPropertyValue('--tom');
    const fios = raio < 10 ? 5 : 13;
    ctx.lineCap = 'round';
    for (let n = 0; n < fios; n++) {
      const fim = ate - n * 5; // pontas desencontradas, como cabelo cortado
      if (fim <= de) continue;
      ctx.beginPath();
      for (let i = de; i < fim; i++) {
        const abre = Math.min(1, (ate - i) / 45);
        const u = (((n / (fios - 1)) * 2 - 1) * 0.75 + Math.sin(i * 0.035 + n * 0.5 + tempo * 0.0006) * 0.4) * raio * abre;
        ctx.lineTo(...lugar(i, u));
      }
      ctx.strokeStyle = n % 4 === 1 ? '#fff' : cor;
      ctx.globalAlpha = n % 4 === 1 ? 0.55 : 0.5 + (n % 3) * 0.2;
      ctx.lineWidth = raio < 10 ? 1.3 : 2.4;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function desenhar(tempo) {
    // no fim da página o desenho chega até o rodapé
    const total = document.documentElement.scrollHeight - innerHeight;
    const alvo = indiceEm(scrollY + altura * (0.62 + 0.38 * Math.min(1, scrollY / total)));
    ponta = parado ? alvo : ponta + (alvo - ponta) * 0.09;
    ctx.clearRect(0, 0, largura, altura);
    const de = Math.max(0, indiceEm(scrollY - 80) - 1);
    const ate = Math.min(Math.floor(ponta), indiceEm(scrollY + altura + 80));
    if (ate - de > 2) (tema === 'salao' ? mecha : cano)(de, ate, parado ? 0 : tempo);
  }

  montar();
  new ResizeObserver(() => { montar(); if (parado) desenhar(0); }).observe(document.querySelector('main'));
  addEventListener('resize', () => { montar(); if (parado) desenhar(0); });
  if (parado) {
    addEventListener('scroll', () => desenhar(0), { passive: true });
    desenhar(0);
  } else {
    const quadro = (tempo) => { desenhar(tempo); requestAnimationFrame(quadro); };
    requestAnimationFrame(quadro);
  }
}
