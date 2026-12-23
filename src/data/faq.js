// Perguntas com resposta em [colchetes] ficam ocultas no site.
const local = { p: 'Onde fica?', r: 'R. Reinaldo Ceschini, 478, Jardim Munhoz Junior, Osasco - SP. Barbearia e salão no mesmo endereço.' };
const precos = { p: 'O preço pode mudar?', r: 'Os valores são base. O preço final é informado antes de começar.' };

export const faq = {
  barbearia: [
    { p: 'Como faço para agendar?', r: 'Toque em + nos serviços que quiser, abra "Meu pedido" e envie pelo WhatsApp. Depois aguarde a confirmação.' },
    local,
    precos,
    { p: 'Posso levar uma referência de corte?', r: 'Sim. Uma foto ajuda a combinar o resultado antes de começar.' },
    { p: 'Preciso lavar o cabelo antes?', r: 'Não é obrigatório, mas cabelo limpo e sem pomada facilita o corte.' },
    { p: 'Quais formas de pagamento são aceitas?', r: 'Débito, crédito, Pix ou dinheiro.' },
    { p: 'Preciso agendar?', r: 'De preferência, sim. Em dias de semana você também pode chegar direto.' },
    { p: 'Atendem crianças?', r: 'Sim.' },
  ],
  salao: [
    { p: 'Preciso agendar?', r: 'De preferência, sim. Em dias de semana você também pode chegar direto.' },
    { p: 'Atendem crianças?', r: 'Sim.' },
    { p: 'Por que informar alergias e histórico capilar?', r: 'Químicas anteriores e alergias mudam o que pode ser aplicado. Informe antes do atendimento; a profissional pode pedir teste de mecha ou de toque.' },
    local,
    { p: 'O preço pode mudar?', r: 'Sim. O valor varia conforme o tamanho, o volume e o estado do cabelo. O preço final é combinado antes de começar.' },
    { p: 'Posso fazer mechas em cabelo com progressiva?', r: 'Depende do produto usado e do estado dos fios. É preciso avaliar e fazer teste de mecha antes.' },
    { p: 'Gestantes podem fazer química?', r: 'Consulte seu médico antes e avise a profissional no agendamento.' },
    { p: 'Quais formas de pagamento são aceitas?', r: 'Débito, crédito, Pix ou dinheiro.' },
  ],
};
