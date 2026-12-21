// Valores informados pelo cliente.
const fixo = (valor) => ({ tipo: 'fixo', valor });
const img = (nome) => `/imagens/barbearia/${nome}.jpg`;

export const servicos = [
  { nome: 'Corte', descricao: 'Qualquer estilo, mesmo valor.', preco: fixo('R$ 35'), imagem: img('degrade-cacheado') },
  { nome: 'Corte + sobrancelha', descricao: 'Visual alinhado em um só horário.', preco: fixo('R$ 40'), imagem: img('cacheado-degrade') },
  { nome: 'Corte + cavanhaque', descricao: 'Cabelo e desenho do cavanhaque.', preco: fixo('R$ 40'), imagem: img('degrade-baixo') },
  { nome: 'Corte infantil', descricao: 'Atendemos crianças.', preco: fixo('R$ 35'), imagem: img('corte-infantil') },
];

export const clube = {
  nome: 'Plano mensal',
  preco: 'R$ 130',
  itens: ['Corte + sobrancelha', '4 atendimentos no mês, um em cada semana'],
};

// Só publique avaliações reais, com autorização de quem escreveu.
export const avaliacoes = [
  { texto: '[avaliação real de cliente]', autor: '[nome do cliente]' },
];

export const galeria = [
  { src: img('platinado-risco'), categoria: 'Cor e desenho', alt: 'Cabelo cacheado platinado com degradê e risco na nuca' },
  { src: img('platinado-lateral'), categoria: 'Cor e desenho', alt: 'Lateral em degradê com cachos platinados' },
  { src: img('degrade-cacheado'), categoria: 'Degradê', alt: 'Degradê com cachos no topo' },
  { src: img('degrade-nuca'), categoria: 'Degradê', alt: 'Degradê na nuca visto de trás' },
  { src: img('degrade-baixo'), categoria: 'Degradê', alt: 'Degradê baixo em cabelo cacheado' },
  { src: img('cacheado-degrade'), categoria: 'Degradê', alt: 'Cabelo cacheado com degradê lateral' },
  { src: img('corte-infantil'), categoria: 'Infantil', alt: 'Corte infantil com topo penteado' },
];
