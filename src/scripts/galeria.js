// Sem JavaScript todas as fotos ficam visíveis e os filtros não aparecem.
for (const galeria of document.querySelectorAll('[data-galeria]')) {
  const grupo = galeria.querySelector('.filtros');
  grupo.hidden = false;
  grupo.addEventListener('click', (e) => {
    const botao = e.target.closest('[data-filtro]');
    if (!botao) return;
    const filtro = botao.dataset.filtro;
    for (const b of grupo.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === botao));
    for (const item of galeria.querySelectorAll('[data-categoria]')) {
      item.hidden = filtro !== 'Todos' && item.dataset.categoria !== filtro;
    }
  });
}
