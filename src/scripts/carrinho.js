// Carrinho de serviços. Só os itens ficam salvos no aparelho; nome e dados de saúde não.
const CHAVE = 'barbershop-pedido';
const janela = document.getElementById('carrinho');
const config = JSON.parse(janela.dataset.config);
const bloco = (quem) => janela.querySelector(`[data-bloco="${quem}"]`);
const junto = document.getElementById('junto');

const ler = () => {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    return Array.isArray(salvo)
      // Pedido antigo: vale o preço atual, e serviço que saiu da lista é descartado.
      ? salvo.filter((i) => config[i?.quem] && Object.hasOwn(config[i.quem].precos, i.nome) && i.qtd > 0)
        .map((i) => ({ ...i, preco: config[i.quem].precos[i.nome] }))
      : [];
  } catch { return []; }
};
let itens = ler();
let apagados = []; // guarda o pedido limpo, para poder desfazer

const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch {} };
const achar = (quem, nome) => itens.find((i) => i.quem === quem && i.nome === nome);
const reais = (v) => `R$ ${v.toLocaleString('pt-BR')}`;
// Usa o primeiro valor do texto; "sob avaliação" fica fora da soma.
const valorDe = (preco) => Number(preco.match(/R\$\s*([\d.]+)/)?.[1].replace('.', '') ?? 0);

function totalTexto(lista) {
  const soma = lista.reduce((s, i) => s + valorDe(i.preco) * i.qtd, 0);
  const fixo = lista.every((i) => /^R\$\s*[\d.]+$/.test(i.preco));
  const avaliar = lista.some((i) => !valorDe(i.preco));
  if (!soma) return 'sob consulta';
  return `${fixo ? '' : 'a partir de '}${reais(soma)}${avaliar ? ' + itens sob consulta' : ''}`;
}

function mensagem(quem) {
  const lista = itens.filter((i) => i.quem === quem);
  const form = bloco(quem).querySelector('form');
  const campo = (n) => form.elements[n].value.trim();
  const linhas = [
    `Olá! Quero agendar (${config[quem].tipo} ${config[quem].aba}):`,
    `Nome: ${campo('nome')} ${campo('sobrenome')}`,
    ...lista.map((i) => `• ${i.qtd}x ${i.nome} (${i.preco})`),
    `Total estimado: ${totalTexto(lista)}`,
    `Dia e horário desejados: ${campo('quando')}`,
  ];
  if (quem === 'salao') linhas.push(`Alergias e histórico capilar: ${campo('saude')}`);
  if (junto.querySelector('input').checked && new Set(itens.map((i) => i.quem)).size > 1) linhas.push('Quero os dois atendimentos no mesmo horário (Combo Família).');
  return linhas.join('\n');
}

const criar = (tag, texto, classe) => {
  const el = document.createElement(tag);
  if (texto) el.textContent = texto;
  if (classe) el.className = classe;
  return el;
};

function desenhar() {
  const grupos = Object.keys(config).filter((q) => itens.some((i) => i.quem === q));

  for (const quem of Object.keys(config)) {
    const secao = bloco(quem);
    const caixa = secao.querySelector('.itens');
    const lista = itens.filter((i) => i.quem === quem);
    secao.hidden = lista.length === 0;
    caixa.replaceChildren();
    for (const item of lista) {
      const linha = criar('div', '', 'item');
      const info = criar('span');
      info.append(criar('strong', item.nome), criar('small', item.preco));
      const controles = criar('span', '', 'qtd');
      for (const [rotulo, passo, nome] of [['−', -1, 'Diminuir'], ['+', 1, 'Aumentar']]) {
        const b = criar('button', rotulo);
        b.type = 'button';
        b.setAttribute('aria-label', `${nome} ${item.nome}`);
        b.addEventListener('click', () => {
          item.qtd += passo;
          if (item.qtd < 1) itens = itens.filter((i) => i !== item);
          atualizar();
        });
        controles.append(b);
        if (passo < 0) controles.append(criar('b', String(item.qtd)));
      }
      linha.append(info, controles);
      caixa.append(linha);
    }
    secao.querySelector('.subtotal').textContent = `Subtotal: ${totalTexto(lista)}`;
  }

  const limpar = document.getElementById('limpar');
  if (itens.length) apagados = [];
  limpar.hidden = !itens.length && !apagados.length;
  limpar.textContent = itens.length ? 'Limpar tudo' : 'Pedido limpo. Desfazer';
  document.getElementById('vazio').hidden = itens.length > 0;
  document.getElementById('dois-envios').hidden = grupos.length < 2;
  junto.hidden = grupos.length < 2;
}

// Cada lado tem o seu formulário e o seu envio. O navegador exige nome e sobrenome antes.
for (const quem of Object.keys(config)) {
  bloco(quem).querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const botao = e.submitter ?? e.target.querySelector('[type="submit"]');
    const { numero, aba, instagram } = config[quem];
    if (numero) {
      window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensagem(quem))}`, '_blank', 'noopener');
      botao.textContent = `WhatsApp aberto ✓ (${aba}) · abrir de novo`;
    } else {
      try { await navigator.clipboard.writeText(mensagem(quem)); botao.textContent = 'Copiado! Cole na conversa do Instagram'; window.open(instagram, '_blank', 'noopener'); }
      catch { botao.textContent = 'Não foi possível copiar'; }
    }
  });
}

janela.addEventListener('close', () => { apagados = []; desenhar(); });

function atualizar() {
  salvar();
  const total = itens.reduce((s, i) => s + i.qtd, 0);
  document.getElementById('contador').textContent = total;
  document.getElementById('abrir-carrinho').hidden = total === 0;
  for (const b of document.querySelectorAll('[data-adicionar]')) {
    const dentro = Boolean(achar(b.dataset.quem, b.dataset.nome));
    b.setAttribute('aria-pressed', String(dentro));
    b.textContent = dentro ? '✓' : '+';
    b.setAttribute('aria-label', `${dentro ? 'Remover' : 'Adicionar'} ${b.dataset.nome}`);
  }
  desenhar();
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-adicionar]');
  if (b) {
    const { quem, nome, preco } = b.dataset;
    if (achar(quem, nome)) itens = itens.filter((i) => i !== achar(quem, nome));
    else {
      itens.push({ quem, nome, preco, qtd: 1 });
      const abrir = document.getElementById('abrir-carrinho');
      abrir.classList.remove('pulou');
      void abrir.offsetWidth; // reinicia a animação
      abrir.classList.add('pulou');
    }
    atualizar();
  } else if (e.target.closest('#limpar')) {
    if (itens.length) [apagados, itens] = [itens, []];
    else [itens, apagados] = [apagados, []];
    atualizar();
  } else if (e.target.closest('#abrir-carrinho')) janela.showModal();
  else if (e.target === janela || e.target.closest('[data-fechar-carrinho]')) janela.close();
});

// Mantém o pedido igual entre abas abertas e ao voltar pelo histórico.
addEventListener('storage', () => { itens = ler(); atualizar(); });
addEventListener('pageshow', () => { itens = ler(); atualizar(); });
atualizar();
