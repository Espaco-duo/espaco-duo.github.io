// Desenhos decorativos nas áreas vazias: aparecem, somem e se mexem conforme a rolagem.
const desenhos = {
  salao: {
    pincel: '<path d="M25 6c-6 8-8 14-6 20h26c2-6 0-12-6-20-4 4-10 4-14 0Z"/><path d="M20 26h24v8H20z"/><path d="M26 34l2 22a4 4 0 0 0 8 0l2-22"/><path d="M28 12v12M36 12v12"/>',
    escova: '<rect x="17" y="4" width="30" height="36" rx="15"/><path d="M25 14v2M32 12v2M39 14v2M25 22v2M32 21v2M39 22v2M25 30v2M32 30v2M39 30v2"/><path d="M28 40l1 17a3 3 0 0 0 6 0l1-17"/>',
    prancha: '<path d="M22 6c4 16 7 30 8 42M42 6c-4 16-7 30-8 42"/><path d="M16 8c4 17 8 33 11 45a6 6 0 0 0 10 0c3-12 7-28 11-45"/><path d="M24 14l3 18M40 14l-3 18"/><circle cx="32" cy="51" r="2"/>',
    secador: '<path d="M8 18c12-8 28-9 36-4a13 13 0 0 1 0 24c-8 4-24 3-36-4Z"/><circle cx="43" cy="26" r="6"/><path d="M34 39l5 19h10l-3-20M8 18v16"/>',
  },
  barbearia: {
    tesoura: '<circle cx="16" cy="48" r="9"/><circle cx="48" cy="48" r="9"/><path d="M22 41 46 6M42 41 18 6"/><circle cx="32" cy="27" r="2"/>',
    maquina: '<path d="M20 16h24l-2 34a10 10 0 0 1-20 0Z"/><path d="M20 16v-6h24v6M24 10V4M29 10V4M35 10V4M40 10V4"/><path d="M28 26h8v12h-8z"/>',
    navalha: '<path d="M6 16h34l6 12H12c-4 0-6-4-6-12Z"/><path d="M40 28l18 24a4 4 0 0 1-6 5L36 32"/><circle cx="42" cy="31" r="2"/>',
    pente: '<rect x="4" y="20" width="56" height="10" rx="3"/><path d="M9 30v16M15 30v16M21 30v16M27 30v16M33 30v16M39 30v12M45 30v12M51 30v12M56 30v12"/>',
  },
};

const tema = desenhos[document.documentElement.dataset.theme];

if (tema) {
  const nomes = Object.keys(tema);
  const enfeites = [];
  let n = 0;
  const criar = (secao, classe) => {
    const el = document.createElement('span');
    el.className = `enfeite ${classe}`;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${tema[nomes[n % nomes.length]]}</svg>`;
    secao.append(el);
    enfeites.push(el);
    n++;
    return el;
  };

  for (const secao of document.querySelectorAll('main .secao')) {
    const altura = secao.offsetHeight;
    secao.classList.add('com-enfeite');
    // um desenho a cada ~450px, alternando os lados
    for (let topo = 40; topo < altura - 120; topo += 450) criar(secao, `${n % 2 ? 'esquerda' : 'direita'}${topo === 40 && !secao.firstElementChild.matches('.cartao') ? ' primeiro' : ''}`).style.top = `${topo}px`;
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    for (const el of enfeites) el.classList.add('aparece');
  } else {
    // sem unobserve: o desenho some ao sair da tela e volta ao entrar
    const olho = new IntersectionObserver((lista) => {
      for (const e of lista) e.target.classList.toggle('aparece', e.isIntersecting);
    }, { rootMargin: '-12% 0px' });
    enfeites.forEach((el) => olho.observe(el));

    let pedido = false;
    const mexer = () => {
      pedido = false;
      enfeites.forEach((el, i) => {
        const onda = Math.sin(scrollY / 160 + i);
        el.firstChild.style.transform = `translateY(${onda * 16}px) rotate(${onda * 18}deg)`;
      });
    };
    addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(mexer); } }, { passive: true });
    mexer();
  }
}
