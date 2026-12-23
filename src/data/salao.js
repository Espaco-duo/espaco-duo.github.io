// Valores informados pelo cliente.
const img = (nome) => `/imagens/salao/${nome}.jpg`;

// Tons da abertura: a cor pinta os fios desenhados e o botão.
export const tons = [
  { nome: 'Ruivo', cor: '#9c3328', foto: img('ruivo'), alt: 'Cabelo ruivo liso e brilhante', servico: 'Coloração', preco: 'a partir de R$ 120' },
  { nome: 'Loiro', cor: '#d9a860', foto: img('loiro-longo'), alt: 'Cabelo loiro longo em camadas', servico: 'Luzes', preco: 'a partir de R$ 480' },
  { nome: 'Loiro com mechas', cor: '#a98a55', foto: img('loiro-liso'), alt: 'Cabelo loiro liso com mechas', servico: 'Luzes', preco: 'a partir de R$ 480' },
  { nome: 'Castanho', cor: '#6b3a26', foto: img('castanho'), alt: 'Cabelo castanho liso com brilho', servico: 'Progressiva', preco: 'a partir de R$ 320' },
  { nome: 'Escuro', cor: '#33211f', foto: img('liso-escuro'), alt: 'Cabelo escuro, longo e liso', servico: 'Progressiva', preco: 'a partir de R$ 320' },
];

export const cronograma = [
  { etapa: 'Hidratação', objetivo: 'Repõe água e devolve maciez.', quando: 'Para fios opacos e ásperos.' },
  { etapa: 'Nutrição', objetivo: 'Repõe óleos e controla o frizz.', quando: 'Para fios secos e arrepiados.' },
  { etapa: 'Reconstrução', objetivo: 'Repõe massa e proteínas.', quando: 'Para fios quebradiços ou com química.' },
];

export const galeria = [
  { src: img('loiro-longo'), categoria: 'Loiros e mechas', alt: 'Cabelo loiro longo em camadas' },
  { src: img('loiro-liso'), categoria: 'Loiros e mechas', alt: 'Cabelo loiro liso com mechas' },
  { src: img('ruivo'), categoria: 'Cor', alt: 'Cabelo ruivo liso e brilhante' },
  { src: img('liso-escuro'), categoria: 'Liso', alt: 'Cabelo escuro, longo e liso' },
  { src: img('castanho'), categoria: 'Liso', alt: 'Cabelo castanho liso com brilho' },
  { src: img('ondas'), categoria: 'Corte e finalização', alt: 'Cabelo escuro longo com pontas onduladas' },
];
