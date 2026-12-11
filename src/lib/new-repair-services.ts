import type { RepairService } from "@/lib/hydraulic-repair-services";

const steps = (equip: string, test: string): RepairService["steps"] => [
  { title: "Orçamento pelo WhatsApp", text: `Envie fotos, modelo e sintomas da sua ${equip} para o WhatsApp (45) 99913-0659. Com essas informações a equipe já orienta o primeiro diagnóstico e combina a coleta.` },
  { title: "Coleta e avaliação", text: `Combinamos a coleta e a entrega no seu endereço em Cascavel e região. Na oficina, o técnico desmonta o que for necessário e identifica a causa real da falha.` },
  { title: "Orçamento aprovado e reparo", text: `Você recebe o orçamento com peças, mão de obra e prazo antes de qualquer serviço. Depois da aprovação, o reparo é feito com peças compatíveis com o modelo.` },
  { title: "Teste e garantia por escrito", text: `${test} O equipamento volta com garantia por escrito do serviço executado.` },
];

export const transpaleteiraService: RepairService = {
  path: "/conserto-transpaleteira-cascavel",
  title: "Conserto de Transpaleteira em Cascavel | Hidraumil",
  description: "Transpaleteira sem levantar, vazando ou com roda travada? Conserto em Cascavel com coleta, garantia por escrito e orçamento pelo WhatsApp.",
  h1: "Conserto de Transpaleteira em Cascavel",
  subtitle: "Reparo de transpaleteiras manuais e elétricas para armazéns, indústrias e comércio de Cascavel e Oeste do Paraná.",
  intro: [
    "Transpaleteira é o nome usado em muitos galpões para o equipamento que levanta e desloca paletes: a mesma família das paleteiras manuais, semielétricas e elétricas. Quando ela para, a carga fica no chão, o caminhão espera na doca e a equipe passa a empurrar volumes de forma improvisada. Por isso o conserto de transpaleteira em Cascavel precisa ser rápido, mas também precisa encontrar a origem do defeito, e não apenas o sintoma que aparece primeiro.",
    "A Hidraumil trabalha há mais de 15 anos com equipamentos hidráulicos de movimentação. Avaliamos bomba, cilindro, válvulas, rodas, rolamentos, garfos e timão, e devolvemos a transpaleteira testada com carga e com garantia por escrito. Atendemos indústrias, atacadistas, supermercados, cooperativas e transportadoras de Cascavel e das cidades vizinhas, com coleta e entrega combinadas pelo WhatsApp.",
  ],
  sections: [
    { title: "Sintomas comuns de defeito na transpaleteira", items: [
      { title: "Não levanta ou levanta só sem carga", text: "Normalmente indica óleo baixo, ar no circuito, vedação da bomba gasta ou válvula de alívio desregulada. Completar o óleo sem achar o vazamento costuma resolver apenas por alguns dias." },
      { title: "Desce sozinha com o palete em cima", text: "É sinal de passagem interna de óleo, quase sempre na válvula de descida ou nas vedações do cilindro. É um defeito de segurança: a carga pode baixar durante o transporte." },
      { title: "Vazamento de óleo no chão", text: "Retentores ressecados, haste riscada ou parafusos de bujão frouxos. Em câmaras frias e ambientes com poeira o desgaste das vedações é mais rápido." },
      { title: "Rodas travando, trepidando ou girando com folga", text: "Rodas de poliuretano descascadas, rolamentos danificados ou eixos tortos deixam a transpaleteira pesada e forçam o operador. Também aceleram o desgaste do piso." },
      { title: "Timão sem retorno ou gatilho sem função", text: "Molas, corrente e haste de comando desregulados impedem selecionar subir, neutro e descer. A transpaleteira pode até levantar, mas não desce quando deveria." },
    ] },
    { title: "Como é feito o reparo", paragraphs: [
      "O reparo começa pela limpeza e pela inspeção do conjunto hidráulico e mecânico. Testamos a bomba sem carga e com carga, verificamos a altura de elevação, a velocidade de descida e o comportamento das válvulas. Em seguida examinamos garfos, soldas, buchas, pinos e rodas. Esse roteiro evita trocar peças boas e garante que o orçamento inclua tudo o que a transpaleteira realmente precisa.",
      "Quando a falha é hidráulica, substituímos o kit de vedação adequado ao modelo, revisamos válvulas, trocamos o óleo pelo tipo correto e retiramos o ar do circuito. Quando é mecânica, trocamos rodas de carga e direcionais, rolamentos, molas e eixos. Nos modelos elétricos e semielétricos avaliamos também bateria, carregador e comandos, informando no orçamento o que será feito em cada parte.",
    ] },
    { title: "Prazo, garantia, coleta e entrega", paragraphs: [
      "O prazo é informado junto com o orçamento e depende do diagnóstico e da disponibilidade das peças. Reparos simples, como troca de vedações e rodas, costumam ser mais rápidos que reformas completas; em qualquer caso você sabe a previsão antes de aprovar. Todo serviço é entregue com garantia por escrito, descrevendo as peças substituídas e o que foi executado.",
      "Para não interromper a operação, combinamos a coleta da transpaleteira no seu endereço e a entrega depois do teste. Se a empresa não pode ficar sem equipamento enquanto o conserto acontece, consulte também a locação de uma paleteira pelo período do reparo.",
    ] },
  ],
  steps: steps("transpaleteira", "Antes da entrega testamos elevação, sustentação e descida com carga, além do giro das rodas e do comando do timão."),
  cityLinksIntro: "A oficina fica em Cascavel e atendemos transpaleteiras de empresas de toda a região Oeste do Paraná. Veja as cidades com página própria:",
  questions: [
    { q: "Transpaleteira e paleteira são a mesma coisa?", a: "Sim. Transpaleteira, paleteira e porta-paletes são nomes diferentes para o mesmo tipo de equipamento. Consertamos modelos manuais, semielétricos e elétricos." },
    { q: "Vocês buscam a transpaleteira na empresa?", a: "Sim, a coleta e a entrega são combinadas pelo WhatsApp (45) 99913-0659 conforme sua cidade e o volume de equipamentos." },
    { q: "Quanto tempo leva o conserto?", a: "O prazo é informado no orçamento, depois da avaliação, porque depende do defeito e das peças necessárias. Consulte pelo WhatsApp." },
    { q: "O conserto tem garantia?", a: "Sim. Todo serviço é entregue com garantia por escrito descrevendo o que foi feito e as peças substituídas." },
  ],
};

export const empilhadeiraManualService: RepairService = {
  path: "/conserto-empilhadeira-manual-cascavel",
  title: "Conserto de Empilhadeira Manual em Cascavel | Hidraumil",
  description: "Empilhadeira manual sem subir, descendo sozinha ou com corrente travando? Conserto em Cascavel com garantia por escrito. Fale no WhatsApp.",
  h1: "Conserto de Empilhadeira Manual em Cascavel",
  subtitle: "Reparo de empilhadeiras manuais e semielétricas: sistema hidráulico, torre, correntes e rodas.",
  intro: [
    "A empilhadeira manual, também chamada de empilhadeira hidráulica manual ou stacker, eleva paletes até prateleiras e mezaninos sem o custo de uma empilhadeira a combustão. Ela combina uma bomba hidráulica acionada pelo timão ou pelo pedal, um cilindro vertical, uma torre com roletes e correntes de elevação. Como trabalha com carga no alto, qualquer falha nesse conjunto deixa de ser apenas um incômodo e passa a ser um risco para o operador e para o estoque.",
    "Na Hidraumil o conserto de empilhadeira manual em Cascavel é feito por técnicos que conhecem o sistema hidráulico por dentro. Avaliamos vedação, válvulas, torre, garfos, correntes e rodas, e devolvemos o equipamento testado na altura de trabalho, com garantia por escrito. Atendemos depósitos, lojas de materiais, indústrias e centros de distribuição de Cascavel e do Oeste do Paraná, com coleta e entrega combinadas.",
  ],
  sections: [
    { title: "Sintomas comuns de defeito na empilhadeira manual", items: [
      { title: "Não sobe até a altura máxima", text: "Óleo insuficiente, ar no circuito ou vedação da bomba desgastada reduzem o curso do cilindro. A torre para no meio do caminho ou só sobe com muitas bombadas." },
      { title: "Garfo desce sozinho", text: "Passagem de óleo pela válvula de descida ou pelas vedações internas do cilindro. Com carga no alto, esse defeito exige parar o uso imediatamente." },
      { title: "Torre trepidando ou travando", text: "Roletes gastos, guias sem lubrificação ou deformações na torre fazem o garfo subir aos trancos. O desgaste aparece como marcas brilhantes nos perfis." },
      { title: "Corrente frouxa, esticada ou com elos duros", text: "Correntes de elevação se alongam com o uso e precisam de ajuste e lubrificação. Elos travados causam movimento irregular e sobrecarregam os pinos." },
      { title: "Rodas e freio sem eficiência", text: "Rodas descascadas e freio de estacionamento sem ação deixam a empilhadeira instável ao posicionar o palete na prateleira." },
    ] },
    { title: "Como é feito o reparo", paragraphs: [
      "Começamos verificando a estrutura: torre, garfos, soldas e pontos de fixação. Em seguida testamos o sistema hidráulico, medindo o curso de elevação, a sustentação da carga e o controle da descida. Correntes são avaliadas quanto ao alongamento e à lubrificação, e os roletes da torre quanto à folga. Com esse diagnóstico o orçamento mostra exatamente quais peças precisam ser trocadas.",
      "O reparo pode incluir troca do kit de vedação da bomba e do cilindro, revisão das válvulas, troca do óleo hidráulico, ajuste ou substituição de correntes, troca de roletes e rodas e regulagem do freio. Em modelos semielétricos, também avaliamos bateria, carregador, botoeiras e motor da bomba. Não alteramos a capacidade de fábrica: a empilhadeira volta trabalhando dentro do que o fabricante indica.",
    ] },
    { title: "Prazo, garantia, coleta e entrega", paragraphs: [
      "O prazo do conserto é informado no orçamento, depois da avaliação, e depende do tipo de defeito e da disponibilidade de peças para o modelo. Você aprova antes de qualquer serviço e recebe o equipamento com garantia por escrito.",
      "Por ser um equipamento alto e pesado, a coleta precisa ser planejada. Combinamos pelo WhatsApp a retirada no seu endereço e a entrega após os testes, em Cascavel e nas cidades da região.",
    ] },
  ],
  steps: steps("empilhadeira manual", "Testamos a elevação até a altura máxima com carga, a sustentação parada e a descida controlada antes de liberar o equipamento."),
  cityLinksIntro: "Recebemos empilhadeiras manuais de Cascavel e de toda a região. Estas são algumas das cidades atendidas:",
  questions: [
    { q: "Vocês consertam empilhadeira manual e semielétrica?", a: "Sim. Consertamos empilhadeiras manuais e semielétricas, tanto a parte hidráulica quanto torre, correntes, rodas e, nos semielétricos, a parte elétrica da bomba." },
    { q: "Minha empilhadeira desce sozinha. Posso continuar usando?", a: "Não. Pare o uso e solicite avaliação pelo WhatsApp (45) 99913-0659. A descida sem comando pode indicar falha de válvula ou vedação e é um risco com carga no alto." },
    { q: "Como funciona a coleta da empilhadeira?", a: "A coleta e a entrega são combinadas pelo WhatsApp conforme o endereço e o tamanho do equipamento." },
    { q: "Qual o prazo e a garantia?", a: "O prazo é informado no orçamento depois da avaliação. Todo conserto é entregue com garantia por escrito." },
  ],
};

export const prensaHidraulicaService: RepairService = {
  path: "/conserto-prensa-hidraulica-cascavel",
  title: "Conserto de Prensa Hidráulica em Cascavel | Hidraumil",
  description: "Prensa hidráulica perdendo pressão, vazando ou sem retorno? Conserto de prensas de oficina em Cascavel com garantia por escrito. Chame no WhatsApp.",
  h1: "Conserto de Prensa Hidráulica em Cascavel",
  subtitle: "Reparo de prensas hidráulicas de oficina e bancada: cilindro, bomba, vedações, manômetro e retorno.",
  intro: [
    "Prensas hidráulicas são usadas em oficinas mecânicas, retíficas, serralherias, oficinas agrícolas e manutenção industrial para sacar e montar rolamentos, buchas, pinos e engrenagens, além de endireitar peças. O princípio é simples: uma bomba manual ou motorizada empurra óleo para um cilindro, que desce com grande força. Quando a prensa perde pressão, vaza ou não retorna, o serviço para e o operador fica exposto a riscos.",
    "A Hidraumil realiza conserto de prensa hidráulica em Cascavel com diagnóstico do conjunto completo: bomba, cilindro, válvulas, mangueiras, manômetro e mola de retorno. Usamos vedações compatíveis, óleo adequado e testamos a prensa com carga antes da entrega, que sai com garantia por escrito. Atendemos oficinas e indústrias de Cascavel e do Oeste do Paraná, com coleta e entrega combinadas pelo WhatsApp.",
  ],
  sections: [
    { title: "Sintomas comuns de defeito na prensa hidráulica", items: [
      { title: "Perde pressão durante o trabalho", text: "O manômetro cai mesmo com a bomba acionada. As causas mais comuns são vedação do cilindro gasta, válvula de retenção sem vedar ou vazamento em conexões." },
      { title: "Cilindro não desce ou desce muito devagar", text: "Óleo baixo, ar no sistema, filtro de sucção obstruído ou bomba com vedação danificada reduzem a vazão e a força disponível." },
      { title: "Cilindro não retorna", text: "Mola de retorno quebrada, válvula de alívio travada ou haste com atrito excessivo deixam o êmbolo preso na posição baixa." },
      { title: "Vazamento na haste, na bomba ou na mangueira", text: "Retentores ressecados, mangueira com o revestimento danificado e conexões frouxas. Vazamento sob pressão é perigoso e precisa ser corrigido antes de usar." },
      { title: "Manômetro sem leitura ou oscilando", text: "Manômetro danificado impede controlar a força aplicada na peça. A troca é simples, mas essencial para trabalhar com segurança." },
    ] },
    { title: "Como é feito o reparo", paragraphs: [
      "Antes de abrir a prensa, testamos o funcionamento para observar onde a pressão se perde. Em seguida desmontamos o cilindro e a bomba, limpamos os componentes e medimos a haste e a camisa. Riscos e ovalização definem se basta trocar o kit de vedação ou se a haste precisa de recuperação. Também avaliamos a estrutura da prensa, a mesa, os pinos de regulagem e as soldas.",
      "O conserto pode incluir troca das vedações do cilindro e da bomba, revisão das válvulas de retenção e alívio, troca de mangueiras e conexões, substituição do manômetro, troca da mola de retorno e do óleo hidráulico. A prensa é montada, sangrada e testada com carga, sempre dentro da capacidade nominal indicada na placa do fabricante.",
    ] },
    { title: "Prazo, garantia, coleta e entrega", paragraphs: [
      "O prazo depende do diagnóstico e das peças necessárias e é informado junto com o orçamento, antes da aprovação. O serviço sai com garantia por escrito.",
      "Prensas de piso são pesadas e precisam de transporte adequado. Combinamos pelo WhatsApp a coleta na sua oficina ou empresa e a entrega depois dos testes. Prensas de bancada e cilindros avulsos também podem ser trazidos diretamente à oficina em Cascavel.",
    ] },
  ],
  steps: steps("prensa hidráulica", "Antes de liberar, a prensa é testada com carga, conferindo a leitura do manômetro, a sustentação da pressão e o retorno do cilindro."),
  cityLinksIntro: "Oficinas e indústrias de Cascavel e de outras cidades da região enviam suas prensas para a Hidraumil. Veja as cidades atendidas:",
  questions: [
    { q: "Que tipos de prensa hidráulica vocês consertam?", a: "Consertamos prensas hidráulicas de oficina, de piso e de bancada, com acionamento manual. Envie fotos e a capacidade pelo WhatsApp (45) 99913-0659 para confirmar o atendimento do seu modelo." },
    { q: "Minha prensa perde pressão. Vale a pena consertar?", a: "Na maioria dos casos sim, pois a perda de pressão costuma vir de vedações ou válvulas. A avaliação mostra se a haste e o cilindro estão em condições de recuperação." },
    { q: "Vocês fazem coleta da prensa?", a: "Sim, a coleta e a entrega são combinadas pelo WhatsApp conforme o tamanho da prensa e a sua cidade." },
    { q: "Qual o prazo e a garantia do conserto?", a: "O prazo é informado no orçamento depois da avaliação. O conserto é entregue com garantia por escrito." },
  ],
};

export const macacoJacareService: RepairService = {
  path: "/conserto-macaco-jacare-cascavel",
  title: "Conserto de Macaco Jacaré em Cascavel | Hidraumil",
  description: "Macaco jacaré que não sobe, desce sozinho ou vaza óleo? Conserto em Cascavel para oficinas e borracharias, com garantia por escrito. Chame no WhatsApp.",
  h1: "Conserto de Macaco Jacaré em Cascavel",
  subtitle: "Reparo de macacos jacaré de 2 a 10 toneladas para oficinas, borracharias, frotas e concessionárias.",
  intro: [
    "O macaco jacaré é o equipamento mais usado em oficinas mecânicas, borracharias, centros automotivos e manutenção de frotas. Ele tem rodas, um braço de elevação longo e uma bomba hidráulica acionada pela alavanca, o que permite posicionar o apoio rapidamente sob o veículo. Por ser usado várias vezes ao dia, com carga e muitas vezes arrastado pelo piso, sofre desgaste em vedações, válvulas, rodízios e articulações.",
    "A Hidraumil faz conserto de macaco jacaré em Cascavel com avaliação completa do sistema hidráulico e da parte mecânica. Trocamos vedações, revisamos válvulas, corrigimos folgas do braço e dos rodízios e testamos o macaco com carga antes de devolvê-lo, com garantia por escrito. Atendemos oficinas e empresas de Cascavel e do Oeste do Paraná, com coleta e entrega combinadas pelo WhatsApp.",
  ],
  sections: [
    { title: "Sintomas comuns de defeito no macaco jacaré", items: [
      { title: "Bombeia e não sobe", text: "Óleo baixo, ar no circuito ou válvula de sucção sem vedar. O braço não se move ou sobe só alguns centímetros." },
      { title: "Sobe sem carga, mas não levanta o veículo", text: "Vedação do pistão da bomba ou do cilindro principal desgastada. A pressão não é suficiente quando o peso aparece." },
      { title: "Desce sozinho com o carro em cima", text: "Válvula de descida que não fecha totalmente ou vedação interna com passagem de óleo. É um defeito grave de segurança." },
      { title: "Vazamento de óleo", text: "Retentores ressecados ou bujão de abastecimento danificado. O óleo no piso também indica que o reservatório vai esvaziar em pouco tempo." },
      { title: "Braço com folga e rodízios travados", text: "Pinos, buchas e rodízios desgastados fazem o apoio balançar e dificultam posicionar o macaco sob o veículo." },
    ] },
    { title: "Como é feito o reparo", paragraphs: [
      "Na oficina o macaco é limpo e testado para confirmar o sintoma. Depois desmontamos a unidade hidráulica, inspecionamos êmbolos, camisa, esferas e sedes das válvulas e verificamos a mola de retorno. Na parte mecânica avaliamos braço, sela de apoio, pinos, buchas, rodízios e a alavanca de acionamento. Esse diagnóstico define o orçamento com as peças que realmente precisam de troca.",
      "O reparo costuma envolver kit de vedação, revisão das válvulas, troca do óleo hidráulico e sangria do sistema, além de troca de pinos, buchas, rodízios ou sela quando necessário. O macaco não tem a capacidade aumentada: ele volta a trabalhar dentro da tonelagem indicada pelo fabricante. Lembre-se de sempre usar cavaletes de apoio ao trabalhar sob um veículo.",
    ] },
    { title: "Prazo, garantia, coleta e entrega", paragraphs: [
      "O prazo é informado junto com o orçamento e depende do defeito e das peças do modelo. Todo conserto é entregue com garantia por escrito.",
      "Oficinas com vários macacos podem enviar os equipamentos juntos. Combinamos pelo WhatsApp a coleta e a entrega em Cascavel e região, ou você pode trazer o macaco diretamente à oficina.",
    ] },
  ],
  steps: steps("macaco jacaré", "Antes da entrega o macaco é testado com carga, conferindo elevação, sustentação parada e descida controlada."),
  cityLinksIntro: "Recebemos macacos jacaré de oficinas e frotas de Cascavel e da região. Algumas das cidades atendidas:",
  questions: [
    { q: "Vocês consertam macaco jacaré de qualquer capacidade?", a: "Consertamos macacos jacaré usados em oficinas, borracharias e frotas. Envie a capacidade e fotos pelo WhatsApp (45) 99913-0659 para confirmar o atendimento do seu modelo." },
    { q: "Meu macaco jacaré desce sozinho. É perigoso?", a: "Sim. Pare o uso e solicite avaliação. A descida sem comando indica falha de válvula ou vedação e pode derrubar a carga." },
    { q: "Vocês buscam o macaco na oficina?", a: "Sim, a coleta e a entrega são combinadas pelo WhatsApp conforme sua cidade e a quantidade de equipamentos." },
    { q: "Qual o prazo e a garantia?", a: "O prazo é informado no orçamento depois da avaliação. O serviço é entregue com garantia por escrito." },
  ],
};

export const newRepairServices = [transpaleteiraService, empilhadeiraManualService, prensaHidraulicaService, macacoJacareService];
