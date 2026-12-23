// Valores informados pelo cliente. "sob consulta" = ainda sem preço informado.
// O último valor de cada item é a foto ilustrativa em /imagens/ilustra.
export const tabela = [
  { categoria: 'Corte e cor', itens: [
    ['Corte feminino', 'Com orientação sobre o formato.', 'a partir de R$ 50', 'corte-feminino'],
    ['Coloração', 'Raiz ou cabelo todo.', 'a partir de R$ 120', 'coloracao'],
    ['Luzes', 'Fios iluminados.', 'a partir de R$ 480', 'luzes'],
  ] },
  { categoria: 'Liso e volume', itens: [
    ['Progressiva', 'Conforme comprimento e volume.', 'a partir de R$ 320', 'alisamento'],
    ['Botox capilar', 'Fios alinhados e com menos volume.', 'a partir de R$ 260', 'botox'],
  ] },
  { categoria: 'Tratamentos', itens: [
    ['Hidratação', 'Devolve água e maciez.', 'a partir de R$ 120', 'hidratacao-longo'],
    ['Terapia capilar', 'Valor por sessão. Pacote a combinar.', 'a partir de R$ 300', 'terapia-capilar'],
    ['Nutrição e reconstrução', 'Conforme a necessidade dos fios.', 'a partir de R$ 150', 'nutricao'],
  ] },
  { categoria: 'Finalização', itens: [
    ['Escova e prancha', 'Lisa ou modelada.', 'a partir de R$ 65', 'escova'],
    ['Penteado', 'Festas e formaturas.', 'a partir de R$ 120', 'penteado'],
  ] },
];

export const avisoPreco = 'Os valores podem variar conforme o tamanho, o volume e o estado do cabelo. O preço final é combinado antes de começar.';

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
