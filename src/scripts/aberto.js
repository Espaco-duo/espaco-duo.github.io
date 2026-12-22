// Troca o horário fixo por "Atendendo agora" ou pela próxima abertura.
const dias = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const partes = Object.fromEntries(
  new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).map((p) => [p.type, p.value]),
);
const hoje = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(partes.weekday);
const hora = Number(partes.hour);

for (const el of document.querySelectorAll('.aberto')) {
  const semana = JSON.parse(el.dataset.semana);
  const agora = semana[hoje];
  if (agora && hora >= agora[0] && hora < agora[1]) {
    el.textContent = `Atendendo agora, até as ${agora[1]}h`;
    el.classList.add('sim');
    continue;
  }
  for (let n = 0; n < 8; n++) {
    const dia = (hoje + n) % 7;
    if (!semana[dia] || (n === 0 && hora >= semana[dia][0])) continue;
    const quando = n === 0 ? 'hoje' : n === 1 ? 'amanhã' : dias[dia];
    el.textContent = `Abre ${quando} às ${semana[dia][0]}h`;
    break;
  }
}
