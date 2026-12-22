// Desenho que contorna a página conforme a rolagem, atrás do conteúdo.
// Barbearia: tesoura que corta uma linha tracejada e solta fios. Salão: mecha de cabelo na cor do tom escolhido.
const tela = document.getElementById('caminho');
const secoes = tela ? [...document.querySelectorAll('main > section')].slice(1) : [];

if (secoes.length) {
  const ctx = tela.getContext('2d');
  const tema = document.documentElement.dataset.theme;
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PASSO = 8; // distância entre os pontos do caminho, em px
  let pontos = [];
  let raio = 20;
  let ponta = 0; // até onde o desenho já chegou
  let largura = 0;
  let altura = 0; // altura da tela de desenho: duas janelas
  let base = 0; // onde a tela de desenho está presa na página
  let antes = 0;

  const topoDe = (el) => el.getBoundingClientRect().top + scrollY;

  // Uma onda larga que vai de uma lateral à outra, da abertura até o rodapé.
  function montar() {
    largura = document.documentElement.clientWidth;
    altura = innerHeight * 2;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    tela.width = largura * dpr;
    tela.height = altura * dpr;
    tela.style.height = `${altura}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    raio = largura < 700 ? 14 : Math.min(36, largura * 0.024);
    const abre = largura / 2 - (tema === 'salao' ? raio * 1.3 : 34);
    const inicio = topoDe(secoes[0]) - 140;
    const fim = topoDe(document.querySelector('.rodape')) + 100;
    // número inteiro de meias voltas, para terminar sempre em uma lateral
    const voltas = Math.max(1, Math.round((fim - inicio) / Math.max(640, largura * 0.72)));
    const ritmo = (Math.PI * voltas) / (fim - inicio);

    pontos = [];
    for (let y = inicio; y < fim;) {
      const inclina = -abre * ritmo * Math.sin((y - inicio) * ritmo);
      const d = Math.hypot(inclina, 1);
      pontos.push({ x: largura / 2 + abre * Math.cos((y - inicio) * ritmo), y, nx: -1 / d, ny: inclina / d });
      y += PASSO / d;
    }
    prender();
  }

  // A tela de desenho rola junto com a página; só muda de lugar quando a janela chega perto da borda dela.
  function prender() {
    const limite = document.documentElement.scrollHeight - altura;
    base = Math.max(0, Math.min(limite, scrollY - altura / 4));
    tela.style.transform = `translateY(${base}px)`;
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
    return [a.x + (b.x - a.x) * f + a.nx * u, a.y + (b.y - a.y) * f + a.ny * u - base];
  };

  // ---------- Barbearia: a tesoura ----------
  const cabelinhos = [];
  const rascunho = document.createElement('canvas'); // a tesoura é montada aqui e carimbada inteira
  const lapis = rascunho.getContext('2d');
  let abertura = 0.3;

  // Uma metade da tesoura: lâmina para a frente, argola para trás. lado = -1 ou 1.
  function metade(ctx, L, lado, angulo) {
    ctx.save();
    ctx.scale(1, lado);
    ctx.rotate(-angulo);
    const aco = ctx.createLinearGradient(0, -L * 0.07, 0, L * 0.05);
    for (const [t, cor] of [[0, '#8f9bb8'], [0.45, '#ffffff'], [0.7, '#c9d2e6'], [1, '#7c88a6']]) aco.addColorStop(t, cor);
    ctx.fillStyle = aco;
    ctx.beginPath();
    ctx.moveTo(-L * 0.14, -L * 0.035);
    ctx.quadraticCurveTo(L * 0.3, -L * 0.1, L, 0);
    ctx.lineTo(-L * 0.1, L * 0.045);
    ctx.closePath();
    ctx.fill();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#c3cce0';
    ctx.lineWidth = L * 0.065;
    ctx.beginPath();
    ctx.moveTo(-L * 0.08, 0);
    ctx.bezierCurveTo(-L * 0.3, L * 0.02, -L * 0.4, L * 0.05, -L * 0.54, L * 0.1);
    ctx.stroke();
    ctx.lineWidth = L * 0.06;
    ctx.beginPath();
    ctx.ellipse(-L * 0.7, L * 0.17, L * 0.17, L * 0.125, 0.25, 0, Math.PI * 2);
    ctx.stroke();
    if (lado > 0) { // apoio do dedo, como nas tesouras de barbeiro
      ctx.lineWidth = L * 0.045;
      ctx.beginPath();
      ctx.moveTo(-L * 0.86, L * 0.2);
      ctx.quadraticCurveTo(-L * 0.98, L * 0.24, -L * 1.04, L * 0.36);
      ctx.stroke();
    }
    ctx.restore();
  }

  function tesoura(de, ate, tempo, passou, andou) {
    const L = largura < 700 ? 52 : 88;
    // linha já cortada, que vai sumindo, e o tracejado que falta cortar
    ctx.lineCap = 'butt';
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#86abff';
    const cauda = 110;
    for (let i = Math.max(Math.floor(de), Math.floor(ate) - cauda); i < ate - 1; i += 4) {
      ctx.globalAlpha = 0.5 * (1 - (ate - i) / cauda);
      ctx.beginPath();
      for (let k = i; k <= Math.min(i + 4, ate); k++) ctx.lineTo(...lugar(k, 0));
      ctx.stroke();
    }
    for (let n = 0; n < 9; n++) {
      ctx.globalAlpha = 0.5 * (1 - n / 9);
      ctx.beginPath();
      const i = ate + L / PASSO + 1.5 + n * 2.6;
      ctx.moveTo(...lugar(i, 0));
      ctx.lineTo(...lugar(i + 1.4, 0));
      ctx.stroke();
    }

    const [x, y] = lugar(ate, 0);
    const p = pontos[Math.min(pontos.length - 1, Math.floor(ate))];
    const rumo = Math.atan2(-p.nx, p.ny);

    // abre e fecha conforme avança; parada, descansa meio aberta
    const alvo = andou > 0.04 ? 0.06 + 0.4 * Math.abs(Math.sin(ate * 0.16)) : 0.26;
    abertura += (alvo - abertura) * (1 - Math.exp(-passou / 60));

    if (andou > 0.25 && cabelinhos.length < 70 && Math.random() < 0.7) {
      const frente = L * (0.4 + Math.random() * 0.5);
      cabelinhos.push({ x: x + Math.cos(rumo) * frente, y: y + base + Math.sin(rumo) * frente, vx: (Math.random() - 0.5) * 0.09, vy: 0.02, giro: Math.random() * 6, roda: (Math.random() - 0.5) * 0.006, t: 5 + Math.random() * 8, vida: 1, cor: Math.random() < 0.6 ? '#e0bd78' : '#f4f6fb' });
    }
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    for (let n = cabelinhos.length - 1; n >= 0; n--) {
      const c = cabelinhos[n];
      c.vida -= passou / 1500;
      if (c.vida <= 0) { cabelinhos.splice(n, 1); continue; }
      c.vy += passou * 0.00022;
      c.x += c.vx * passou;
      c.y += c.vy * passou;
      c.giro += c.roda * passou;
      ctx.globalAlpha = c.vida * 0.75;
      ctx.strokeStyle = c.cor;
      ctx.beginPath();
      ctx.arc(c.x, c.y - base, c.t, c.giro, c.giro + 1.7);
      ctx.stroke();
    }

    // sobre o conteúdo ela fica mais apagada; nas laterais, nítida
    const margem = (largura - document.querySelector('main .secao').clientWidth) / 2;
    const dentro = Math.max(0, Math.min(1, (Math.min(x, largura - x) - margem * 0.5) / (margem + 40)));
    const nitidez = 2;
    const caixa = L * 2.6;
    rascunho.width = rascunho.height = caixa * nitidez;
    lapis.setTransform(nitidez, 0, 0, nitidez, (caixa * nitidez) / 2, (caixa * nitidez) / 2);
    metade(lapis, L, 1, abertura);
    metade(lapis, L, -1, abertura);
    lapis.fillStyle = '#2b57c9';
    lapis.beginPath();
    lapis.arc(0, 0, L * 0.045, 0, Math.PI * 2);
    lapis.fill();
    ctx.save();
    ctx.globalAlpha = 1 - dentro * 0.4;
    ctx.translate(x, y);
    ctx.rotate(rumo);
    ctx.drawImage(rascunho, -caixa / 2, -caixa / 2, caixa, caixa);
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  // ---------- Salão: a mecha ----------
  const secaoSalao = document.querySelector('.tons-salao');
  // mistura uma cor #rrggbb com branco (t > 0) ou preto (t < 0)
  const misturar = (hex, t) => `rgb(${[1, 3, 5].map((k) => { const v = parseInt(hex.slice(k, k + 2), 16); return Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t)); }).join(' ')})`;
  let tomAtual = '';
  let tons = [];

  function mecha(de, ate, tempo) {
    const tom = secaoSalao?.style.getPropertyValue('--tom').trim() || '#9c3328';
    if (tom !== tomAtual) { tomAtual = tom; tons = [-0.35, 0, 0.18, -0.15, 0.4, 0.08].map((t) => misturar(tom, t)); }
    const fios = largura < 700 ? 16 : 34;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // a mecha gira devagar sobre si mesma: estreita e alarga ao longo do caminho
    const lado = (i, n) => {
      const v = (n / (fios - 1)) * 2 - 1;
      const volta = 0.62 + 0.38 * Math.cos(i * 0.022 + tempo * 0.00035);
      const ponta = Math.min(1, 0.12 + (ate - i) / 70);
      return (v * volta + Math.sin(i * 0.03 + n * 1.7 + tempo * 0.0005) * 0.13) * raio * 1.15 * ponta;
    };
    for (let n = 0; n < fios; n++) {
      const fim = Math.floor(ate - ((n * 7) % fios) * 0.9);
      if (fim <= de + 2) continue;
      ctx.beginPath();
      for (let i = de; i < fim; i += 2) ctx.lineTo(...lugar(i, lado(i, n)));
      ctx.strokeStyle = tons[n % tons.length];
      ctx.globalAlpha = 0.78;
      ctx.lineWidth = n % 5 === 0 ? 2.4 : 1.5;
      ctx.stroke();
    }
    // reflexos de luz que correm pelos fios
    const espaco = 95;
    const corrida = (tempo * 0.012) % espaco;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.6;
    for (let m = Math.floor(de / espaco) - 1; m * espaco + corrida < ate; m++) {
      for (let n = Math.floor(fios * 0.25); n < fios * 0.7; n += 2) {
        const meio = m * espaco + corrida + (n % 3) * 3;
        for (const [abre, alfa] of [[9, 0.28], [5, 0.45]]) {
          const a = Math.max(de, Math.floor(meio - abre));
          const b = Math.min(ate - 12, Math.floor(meio + abre));
          if (b - a < 2) continue;
          ctx.globalAlpha = alfa;
          ctx.beginPath();
          for (let i = a; i <= b; i++) ctx.lineTo(...lugar(i, lado(i, n)));
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function desenhar(tempo) {
    const folga = scrollY - base;
    if (folga < altura * 0.1 || folga > altura * 0.4) prender();
    // no fim da página o desenho chega até o rodapé
    const total = document.documentElement.scrollHeight - innerHeight;
    const alvo = indiceEm(scrollY + innerHeight * (0.6 + 0.4 * Math.min(1, scrollY / total)));
    const passou = Math.min(100, tempo - antes);
    antes = tempo;
    // aproximação pelo tempo: mesma suavidade em telas de 60 ou 120 Hz
    const saiu = ponta;
    ponta = parado ? alvo : ponta + (alvo - ponta) * (1 - Math.exp(-passou / 180));
    ctx.clearRect(0, 0, largura, altura);
    const de = Math.max(0, indiceEm(scrollY - 200) - 1);
    const ate = Math.min(ponta, indiceEm(scrollY + innerHeight + 200));
    if (ate - de > 2) (tema === 'salao' ? mecha : tesoura)(de, ate, parado ? 0 : tempo, passou, Math.abs(ponta - saiu));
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
