// Valores informados pelo cliente.
const img = (nome) => `/imagens/barbearia/${nome}.jpg`;

export const clube = {
  nome: 'Plano mensal',
  preco: 'R$ 130',
  itens: ['Corte + sobrancelha', '4 atendimentos no mês, um em cada semana'],
  avulso: 'R$ 160', // 4 x corte + sobrancelha (R$ 40)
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
  { src: img('cacheado-degrade'), categoria: 'Degradê', alt: 'Cabelo cacheado com degradê lateral' },
  { src: img('corte-infantil'), categoria: 'Infantil', alt: 'Corte infantil com topo penteado' },
];
