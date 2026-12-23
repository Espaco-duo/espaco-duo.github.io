// Fonte única dos dados compartilhados. Troque os textos entre [colchetes].
export const negocio = {
  nome: 'Espaço Duo',
  dominio: '[https://dominio]',
  endereco: {
    rua: 'R. Reinaldo Ceschini, 478',
    bairro: 'Jardim Munhoz Junior',
    cidade: 'Osasco',
    uf: 'SP',
    cep: '06246-150',
  },
  horarios: [
    { texto: 'Terça a sábado, das 9h às 18h' },
    { texto: 'Às quintas, o salão atende a partir das 17h; a barbearia, o dia todo' },
  ],
  pagamento: 'Débito, crédito, Pix ou dinheiro',
};

export const profissionais = {
  barbearia: {
    rota: '/barbearia',
    aba: 'LC BARBER',
    tipo: 'Barbearia',
    nomeAmbiente: 'Barbearia LC BARBER',
    nome: 'Luiz Ricardo',
    schema: 'Tu-Sa 09:00-18:00', // formato do Google
    // hora de abrir e fechar por dia da semana (0 = domingo)
    semana: { 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 18] },
    whatsapp: '5511987485255', // só números com DDI e DDD
    instagram: 'lc_barber7',
    mensagem: 'Olá! Quero agendar um horário na barbearia.\nServiço: \nDia e horário desejados: ',
    mensagemCombo: 'Olá! Quero o Combo Família (barbearia e salão no mesmo horário).\nDia e horário desejados: \nQuem vai ao salão: ',
  },
  salao: {
    rota: '/salao',
    aba: 'BIA STAR',
    tipo: 'Salão',
    nomeAmbiente: 'Salão BIA STAR',
    nome: 'Bia',
    schema: 'Tu,We,Fr,Sa 09:00-18:00',
    semana: { 2: [9, 18], 3: [9, 18], 4: [17, 18], 5: [9, 18], 6: [9, 18] },
    whatsapp: '5511953704443',
    instagram: 'salaodebelezabiastar_',
    mensagem: 'Olá! Quero agendar um horário no salão.\nServiço: \nDia e horário desejados: \nAlergias: \nHistórico capilar (coloração, alisamento, outras químicas): ',
    mensagemCombo: 'Olá! Quero o Combo Família (salão e barbearia no mesmo horário).\nDia e horário desejados: \nQuem vai à barbearia: \nAlergias: \nHistórico capilar: ',
  },
};

export const combo = {
  titulo: 'Combo Família',
  condicao: '[condição ou desconto do combo]',
};

export const preenchido = (v) => typeof v === 'string' && v !== '' && !v.includes('[');

export function linkWhatsApp(chave, mensagem = profissionais[chave].mensagem) {
  const numero = profissionais[chave].whatsapp;
  const digitos = preenchido(numero) ? numero.replace(/\D/g, '') : '';
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}

export const enderecoTexto = () => {
  const e = negocio.endereco;
  return `${e.rua}, ${e.bairro}, ${e.cidade} - ${e.uf}, ${e.cep}`;
};

// Enquanto não houver WhatsApp, o contato do ambiente é o Instagram.
export const temWhatsApp = (chave) => preenchido(profissionais[chave].whatsapp);
export const linkInstagram = (chave) =>
  preenchido(profissionais[chave].instagram) ? `https://www.instagram.com/${profissionais[chave].instagram}/` : null;
export const linkRota = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(enderecoTexto())}`;
export const telefoneFormatado = (chave) =>
  profissionais[chave].whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
