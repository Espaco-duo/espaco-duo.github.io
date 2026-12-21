// Valores informados pelo cliente. "sob consulta" = ainda sem preço informado.
export const tabela = [
  { categoria: 'Tratamentos', itens: [
    ['Hidratação (cabelo curto)', 'Devolve água e maciez.', 'R$ 50'],
    ['Hidratação (cabelo médio)', 'Devolve água e maciez.', 'R$ 65'],
    ['Hidratação (cabelo longo)', 'Devolve água e maciez.', 'R$ 80'],
    ['Nutrição e reconstrução', 'Conforme a necessidade dos fios.', 'sob consulta'],
  ] },
  { categoria: 'Cor e mechas', itens: [
    ['Luzes', 'Fios iluminados.', 'R$ 130'],
    ['Coloração', 'Raiz ou cabelo todo.', 'sob consulta'],
  ] },
  { categoria: 'Corte e finalização', itens: [
    ['Corte feminino', 'Com orientação sobre o formato.', 'sob consulta'],
    ['Escova e prancha', 'Lisa ou modelada.', 'sob consulta'],
    ['Alisamento', 'Conforme comprimento e volume.', 'sob consulta'],
    ['Penteado', 'Festas e formaturas.', 'sob consulta'],
  ] },
];

export const estilos = {
  titulo: 'Guia de mechas e tons',
  itens: [
    ['Luzes', 'Mechas finas desde perto da raiz, para clarear o todo.'],
    ['Balayage', 'Clareamento à mão livre, com crescimento discreto.'],
    ['Ombré', 'Raiz escura que clareia em direção às pontas.'],
    ['Morena iluminada', 'Reflexos quentes sem perder a base morena.'],
    ['Contorno', 'Mechas na frente para iluminar o rosto.'],
    ['Cobertura de brancos', 'Cor próxima do natural, com retoques periódicos.'],
  ],
};

export const cuidados = {
  titulo: 'Antes e depois do atendimento',
  itens: [
    ['Antes da química', 'Conte o que já foi aplicado, inclusive em casa, e avise sobre alergias.'],
    ['Depois da cor', 'Use shampoo para cabelos coloridos e evite água muito quente.'],
    ['No dia a dia', 'Protetor térmico antes de secador ou prancha.'],
  ],
};
