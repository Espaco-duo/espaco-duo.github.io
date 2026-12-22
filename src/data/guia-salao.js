// Valores informados pelo cliente. "sob consulta" = ainda sem preço informado.
// O último valor de cada item é a foto ilustrativa em /imagens/ilustra.
export const tabela = [
  { categoria: 'Tratamentos', itens: [
    ['Hidratação (cabelo curto)', 'Devolve água e maciez.', 'R$ 50', 'hidratacao-curto'],
    ['Hidratação (cabelo médio)', 'Devolve água e maciez.', 'R$ 65', 'hidratacao-medio'],
    ['Hidratação (cabelo longo)', 'Devolve água e maciez.', 'R$ 80', 'hidratacao-longo'],
    ['Nutrição e reconstrução', 'Conforme a necessidade dos fios.', 'sob consulta', 'nutricao'],
  ] },
  { categoria: 'Cor e mechas', itens: [
    ['Luzes', 'Fios iluminados.', 'R$ 130', 'luzes'],
    ['Coloração', 'Raiz ou cabelo todo.', 'sob consulta', 'coloracao'],
  ] },
  { categoria: 'Corte e finalização', itens: [
    ['Corte feminino', 'Com orientação sobre o formato.', 'sob consulta', 'corte-feminino'],
    ['Escova e prancha', 'Lisa ou modelada.', 'sob consulta', 'escova'],
    ['Alisamento', 'Conforme comprimento e volume.', 'sob consulta', 'alisamento'],
    ['Penteado', 'Festas e formaturas.', 'sob consulta', 'penteado'],
  ] },
];

export const estilos = {
  titulo: 'Guia de mechas e tons',
  itens: [
    ['Luzes', 'Mechas finas desde perto da raiz, para clarear o todo.', 'mechas-finas'],
    ['Balayage', 'Clareamento à mão livre, com crescimento discreto.', 'balayage'],
    ['Ombré', 'Raiz escura que clareia em direção às pontas.', 'ombre'],
    ['Morena iluminada', 'Reflexos quentes sem perder a base morena.', 'morena-iluminada'],
    ['Contorno', 'Mechas na frente para iluminar o rosto.', 'contorno'],
    ['Cobertura de brancos', 'Cor próxima do natural, com retoques periódicos.', 'brancos'],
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
