// Valores informados pelo cliente. "sob consulta" = ainda sem preço informado.
// O último valor de cada item é a foto ilustrativa em /imagens/ilustra.
export const tabela = [
  { categoria: 'Cortes', itens: [
    ['Corte', 'Social, degradê, tesoura ou outro estilo: mesmo valor.', 'R$ 35', 'corte'],
    ['Corte infantil', 'Atendemos crianças.', 'R$ 35', 'corte-infantil'],
  ] },
  { categoria: 'Barba e sobrancelha', itens: [
    ['Cavanhaque', 'Desenho e acabamento.', 'R$ 10', 'cavanhaque'],
    ['Sobrancelha', 'Limpeza e alinhamento.', 'R$ 10', 'sobrancelha'],
    ['Barba completa', 'Desenho com navalha.', 'sob consulta', 'barba'],
  ] },
  { categoria: 'Combos', itens: [
    ['Corte + sobrancelha', 'Os dois no mesmo horário.', 'R$ 40', 'corte-sobrancelha'],
    ['Corte + cavanhaque', 'Os dois no mesmo horário.', 'R$ 40', 'corte-cavanhaque'],
  ] },
  { categoria: 'Cor', itens: [
    ['Luzes e platinado', 'Valor combinado conforme o cabelo.', 'sob consulta', 'platinado'],
    ['Pigmentação', 'Cabelo ou barba.', 'sob consulta', 'pigmentacao'],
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
    ['Social', 'Clássico, penteado de lado.', 'social'],
    ['Americano', 'Laterais baixas e topo com volume.', 'americano'],
    ['Barba desenhada', 'Contorno marcado que valoriza o queixo.', 'barba-desenhada'],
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
