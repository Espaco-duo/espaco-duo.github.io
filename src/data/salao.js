// Valores informados pelo cliente.
const img = (nome) => `/imagens/salao/${nome}.jpg`;

export const servicos = [
  { nome: 'Hidratação', descricao: 'Valor conforme o comprimento.', preco: { tipo: 'faixa', de: 'R$ 50', ate: 'R$ 80' }, imagem: img('liso-escuro') },
  { nome: 'Luzes', descricao: 'Fios iluminados.', preco: { tipo: 'fixo', valor: 'R$ 130' }, imagem: img('loiro-longo') },
  { nome: 'Coloração', descricao: 'Raiz ou cabelo todo.', preco: {}, imagem: img('ruivo') },
  { nome: 'Alisamento e escova', descricao: 'Liso com brilho e movimento.', preco: {}, imagem: img('castanho') },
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
  { src: img('produtos-cachos'), categoria: 'Produtos', alt: 'Linha de produtos para cachos no salão' },
];
