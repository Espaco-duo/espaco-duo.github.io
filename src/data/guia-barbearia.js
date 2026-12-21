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

export const estilos = {
  titulo: 'Qual corte combina com você?',
  itens: [
    ['Low fade', 'Degradê baixo, discreto. Bom para quem usa ambiente formal.'],
    ['Mid fade', 'Começa na altura da têmpora. Equilibrado e versátil.'],
    ['High fade', 'Degradê alto, com mais contraste.'],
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
