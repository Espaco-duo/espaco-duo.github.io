// Valores informados pelo cliente. "sob consulta" = ainda sem preço informado.
export const tabela = [
  { categoria: 'Cortes', itens: [
    ['Corte', 'Social, degradê, tesoura ou outro estilo: mesmo valor.', 'R$ 35'],
    ['Corte infantil', 'Atendemos crianças.', 'R$ 35'],
  ] },
  { categoria: 'Barba e sobrancelha', itens: [
    ['Cavanhaque', 'Desenho e acabamento.', 'R$ 10'],
    ['Sobrancelha', 'Limpeza e alinhamento.', 'R$ 10'],
    ['Barba completa', 'Desenho com navalha.', 'sob consulta'],
  ] },
  { categoria: 'Combos', itens: [
    ['Corte + sobrancelha', 'Os dois no mesmo horário.', 'R$ 40'],
    ['Corte + cavanhaque', 'Os dois no mesmo horário.', 'R$ 40'],
  ] },
  { categoria: 'Cor', itens: [
    ['Luzes e platinado', 'Valor combinado conforme o cabelo.', 'sob consulta'],
    ['Pigmentação', 'Cabelo ou barba.', 'sob consulta'],
  ] },
];

// altura: quanto o degradê sobe no desenho (0 = nuca)
export const degrades = [
  { nome: 'Baixo', altura: 0, texto: 'Low fade: discreto, bom para ambiente formal.' },
  { nome: 'Médio', altura: 34, texto: 'Mid fade: começa na altura da têmpora. Equilibrado e versátil.' },
  { nome: 'Alto', altura: 66, texto: 'High fade: sobe mais e dá mais contraste.' },
];

export const estilos = {
  titulo: 'Outros estilos',
  itens: [
    ['Social', 'Clássico, penteado de lado.'],
    ['Americano', 'Laterais baixas e topo com volume.'],
    ['Barba desenhada', 'Contorno marcado que valoriza o queixo.'],
  ],
};

export const cuidados = {
  titulo: 'Cuidados em casa',
  itens: [
    ['Barba', 'Lave, seque bem e use óleo ou balm para evitar ressecamento.'],
    ['Corte em dia', 'Um degradê costuma pedir retoque a cada 2 ou 3 semanas.'],
    ['Finalização', 'Pomada para brilho ou fixação; pó para volume sem peso.'],
  ],
};
