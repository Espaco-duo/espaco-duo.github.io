// Regras de preço (ver CLAUDE.md)
export function textoPreco(p) {
  switch (p.tipo) {
    case 'fixo': return p.valor;
    case 'apartir': return `a partir de ${p.valor}`;
    case 'faixa': return `${p.de} a ${p.ate}`;
    default: return 'sob consulta';
  }
}
