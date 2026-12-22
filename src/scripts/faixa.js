// Setas da faixa de fotos. No celular basta arrastar com o dedo.
for (const secao of document.querySelectorAll('.trabalhos')) {
  const faixa = secao.querySelector('.faixa');
  const setas = [...secao.querySelectorAll('[data-passo]')];
  const suave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  for (const b of setas) {
    b.addEventListener('click', () => {
      const passo = faixa.firstElementChild.offsetWidth * 2;
      faixa.scrollBy({ left: b.dataset.passo * passo, behavior: suave });
    });
  }
  const conferir = () => {
    setas[0].disabled = faixa.scrollLeft < 8;
    setas[1].disabled = faixa.scrollLeft + faixa.clientWidth > faixa.scrollWidth - 8;
  };
  faixa.addEventListener('scroll', conferir, { passive: true });
  new ResizeObserver(conferir).observe(faixa);
}
