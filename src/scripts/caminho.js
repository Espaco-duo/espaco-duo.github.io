// Desenho que contorna a página conforme a rolagem, atrás do conteúdo.
// Barbearia: cano de barbeiro listrado. Salão: mecha de cabelo na cor do tom escolhido.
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

    raio = largura < 700 ? 9 : Math.min(24, largura * 0.016);
    if (tema === 'salao') raio *= 1.5;
    const abre = largura / 2 - raio * 1.6;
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
    const limitar = (i) => Math.max(de, Math.min(ate, i));
    for (let k = Math.floor((de - giro) / (ciclo / 2)) - 2; k * (ciclo / 2) + giro < ate + ciclo; k++) {
      const inicio = k * (ciclo / 2) + giro;
      ctx.beginPath();
      for (const u of lados) ctx.lineTo(...lugar(limitar(inicio + torcer(u)), u * raio));
      for (const u of [...lados].reverse()) ctx.lineTo(...lugar(limitar(inicio + faixa + torcer(u)), u * raio));
      ctx.fillStyle = k % 2 ? '#d8323f' : '#2459d6';
      ctx.fill();
    }

    // sombra nas beiradas e reflexo do vidro
    for (const [u, cor, g] of [[-0.86, 'rgb(5 10 35 / .38)', 0.3], [0.86, 'rgb(5 10 35 / .38)', 0.3], [-0.62, 'rgb(5 10 35 / .16)', 0.3], [0.62, 'rgb(5 10 35 / .16)', 0.3], [0.3, 'rgb(255 255 255 / .5)', 0.2]]) linha(de, ate, u * raio, cor, raio * g);

    // ponteira de metal
    const p = pontos[Math.floor(ate)];
    ctx.save();
    ctx.translate(p.x, p.y - base);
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
    const fios = raio < 15 ? 9 : 20;
    ctx.lineCap = 'round';
    for (let n = 0; n < fios; n++) {
      const fim = Math.floor(ate - ((n * 7) % fios) * 1.6); // pontas desencontradas, como cabelo cortado
      if (fim <= de) continue;
      ctx.beginPath();
      for (let i = de; i < fim; i++) {
        const abre = Math.min(1, 0.25 + (ate - i) / 60);
        const u = (((n / (fios - 1)) * 2 - 1) * 0.75 + Math.sin(i * 0.03 + n * 0.35 + tempo * 0.0005) * 0.35) * raio * abre;
        ctx.lineTo(...lugar(i, u));
      }
      ctx.strokeStyle = n % 4 === 1 ? '#fff' : cor;
      ctx.globalAlpha = n % 4 === 1 ? 0.55 : 0.5 + (n % 3) * 0.2;
      ctx.lineWidth = raio < 15 ? 1.4 : 2.2;
      ctx.stroke();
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
    ponta = parado ? alvo : ponta + (alvo - ponta) * (1 - Math.exp(-passou / 180));
    ctx.clearRect(0, 0, largura, altura);
    const de = Math.max(0, indiceEm(scrollY - 200) - 1);
    const ate = Math.min(ponta, indiceEm(scrollY + innerHeight + 200));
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
