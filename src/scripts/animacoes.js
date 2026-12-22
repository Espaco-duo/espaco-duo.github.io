// Revela blocos ao rolar, cria a onda nos botões e amplia fotos ao clicar.
const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduzir && 'IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('visivel');
      observador.unobserve(e.target);
      // remove as classes depois, para não travar o efeito de hover
      setTimeout(() => e.target.classList.remove('revelar', 'visivel'), 1400);
    }
  }, { threshold: 0.1 });

  for (const el of document.querySelectorAll('main .secao h2, main .cartao, main .faixa li, main details')) {
    // só esconde o que ainda está abaixo da tela
    if (el.getBoundingClientRect().top > innerHeight) {
      // cartões vizinhos entram em sequência
      el.style.setProperty('--atraso', `${([...el.parentElement.children].indexOf(el) % 4) * 0.1}s`);
      el.classList.add('revelar');
      observador.observe(el);
    }
  }
}

document.addEventListener('pointerdown', (e) => {
  const botao = e.target.closest('.botao');
  if (!botao || reduzir) return;
  const caixa = botao.getBoundingClientRect();
  const lado = Math.max(caixa.width, caixa.height);
  const onda = document.createElement('span');
  onda.className = 'onda';
  onda.style.cssText = `width:${lado}px;height:${lado}px;left:${e.clientX - caixa.left - lado / 2}px;top:${e.clientY - caixa.top - lado / 2}px`;
  botao.append(onda);
  onda.addEventListener('animationend', () => onda.remove());
});

const visor = document.getElementById('visor');
document.addEventListener('click', (e) => {
  const foto = e.target.closest('[data-ampliar]');
  if (foto) {
    const origem = foto.querySelector('img');
    const destino = visor.querySelector('img');
    destino.src = foto.dataset.ampliar || origem.src;
    destino.alt = origem.alt;
    visor.showModal();
  } else if (e.target === visor || e.target.closest('[data-fechar]')) {
    visor.close();
  }
});

// Altura do cabeçalho, barra de leitura e seção atual no menu.
const topo = document.querySelector('.topo');
new ResizeObserver(() => document.documentElement.style.setProperty('--topo', `${topo.offsetHeight}px`)).observe(topo);

const links = [...document.querySelectorAll('.secoes a')];
let ativo;
const aoRolar = () => {
  // o ícone de contato só aparece depois da abertura, que já tem botão de agendar
  document.querySelector('.flutuante')?.classList.toggle('visivel', scrollY > innerHeight * 0.6);
  const total = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty('--lido', total > 0 ? scrollY / total : 0);
  const atual = links.filter((a) => document.querySelector(a.hash)?.getBoundingClientRect().top < innerHeight * 0.4).pop();
  if (atual === ativo) return;
  ativo?.classList.remove('ativo');
  atual?.classList.add('ativo');
  ativo = atual;
  if (atual) {
    const lista = atual.closest('ul');
    lista.scrollTo({ left: atual.parentElement.offsetLeft - lista.clientWidth / 3, behavior: reduzir ? 'auto' : 'smooth' });
  }
};
addEventListener('scroll', aoRolar, { passive: true });
aoRolar();
