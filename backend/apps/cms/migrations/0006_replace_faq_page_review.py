from django.db import migrations


FAQS = [
    {
        "source_id": "faq-review-1",
        "source_category": "reservas",
        "category": "booking",
        "question": "Como reservo um tour ou pacote?",
        "answer": """Você pode reservar seu tour ou pacote de três formas simples:

1. Pelo WhatsApp: clique no botão do WhatsApp em nosso site e converse diretamente com um especialista em viagens — rápido, fácil e seguro. É o canal mais ágil para tirar dúvidas e dar início à sua reserva.

2. Pelo site: preencha o formulário de reserva na página do tour de sua escolha. Nossa equipe responde em até 24 horas com um orçamento personalizado e todos os detalhes do pacote.

3. Por e-mail: envie sua solicitação para o nosso e-mail de contato e um dos nossos especialistas em viagens irá atender você pessoalmente, com orientações detalhadas sobre o roteiro, valores e condições.

Seja qual for o método escolhido, nós vamos orientar você durante todo o processo de reserva e confirmaremos sua reserva o mais breve possível, após o envio do orçamento detalhado e a confirmação do pagamento conforme as condições combinadas.""",
    },
    {
        "source_id": "faq-review-2",
        "source_category": "pagamentos",
        "category": "payment",
        "question": "Quais métodos de pagamento vocês aceitam?",
        "answer": """Aceitamos os seguintes métodos de pagamento, com facilidades que variam conforme o pacote, a data da viagem e as regras e condições específicas de cada roteiro:

1. PIX à vista (com desconto)
Pagamento integral por PIX, com desconto de 2% a 5%, conforme o pacote e as regras e condições aplicáveis. O percentual exato é informado no seu orçamento.

2. PIX combinado (tabela de parcelas personalizada)
Você pode combinar o PIX com uma tabela de parcelas acordada com a nossa equipe, conforme o pacote e a data da viagem. As condições são definidas caso a caso e informadas por escrito no orçamento.

3. Forma tradicional: entrada + até 5x no cartão de crédito
Pagamento de uma entrada e o restante em até 5x no cartão de crédito (Visa e MasterCard). Nesse formato, enviamos um link seguro e personalizado para o seu e-mail ou WhatsApp, ou você pode nos enviar os dados do cartão conforme orientação da nossa equipe.

4. Cartão de crédito ou débito (Visa e MasterCard) via link de pagamento personalizado
Pagamento à vista por meio de link seguro e personalizado enviado para o seu e-mail ou WhatsApp.

5. Transferência bancária (TED)
Transferência direta para nossa conta bancária no Brasil, em reais (BRL).

Importante: os percentuais de desconto no PIX (2% a 5%) e as condições de parcelamento variam conforme o pacote, a data da viagem e as regras e condições específicas de cada roteiro. O valor exato é sempre informado por escrito no seu orçamento, antes da confirmação. A reserva só é confirmada após o pagamento da entrada ou sinal, conforme o combinado, e o envio do voucher.

Para mais informações sobre métodos de pagamento e condições específicas do seu pacote, entre em contato.""",
    },
    {
        "source_id": "faq-review-3",
        "source_category": "cancelamentos",
        "category": "booking",
        "question": "Qual é a política de cancelamento?",
        "answer": """Nossa política de cancelamento segue as regras abaixo. Todas as solicitações devem ser feitas por escrito, e as multas são calculadas sobre a parte reembolsável do pacote, conforme o prazo de aviso antes da data de início da viagem.

1. Como solicitar o cancelamento
Todas as solicitações de cancelamento devem ser enviadas por escrito por e-mail (preferencial) ou WhatsApp (somente mensagem de texto). Não aceitamos cancelamentos verbais, por ligação ou mensagem de áudio.

2. Direito de arrependimento de 7 dias (reembolso integral)
De acordo com o Artigo 49 do Código de Defesa do Consumidor (CDC), para reservas realizadas fora do estabelecimento comercial (site, WhatsApp ou e-mail), você tem 7 dias corridos a partir da confirmação da reserva para solicitar o cancelamento, sem necessidade de justificativa, com reembolso integral de todos os valores já pagos (entrada, parcelas já cobradas ou valor total), sem qualquer multa, taxa administrativa ou desconto de taxas de cartão de crédito. As parcelas futuras ainda não cobradas serão canceladas. Esta regra se aplica quando a data da viagem estiver a mais de 60 dias.

3. Após 7 dias: dedução de custos do fornecedor + multa + taxa de serviço
Primeiro passo: dedução de custos não reembolsáveis já pagos ao fornecedor. Para serviços pagos antecipadamente ao fornecedor e que ele não reembolsa (como tarifa aérea já emitida ou tarifa hoteleira promocional não reembolsável), esses custos serão deduzidos do valor reembolsável. A Girassol fornecerá a política de não reembolso do fornecedor ou o comprovante de cobrança como base.

Segundo passo: aplicação de multa sobre o valor reembolsável restante:
• Mais de 60 dias: 10%
• De 59 a 30 dias: 15%
• De 29 a 15 dias: 20%
• 14 dias ou menos: 20% (limite máximo padrão)

Terceiro passo: taxa de serviço (intermediação) de 15%. Conforme previsto no contrato assinado pelo cliente e na Lei 11.771/2008, cobramos uma taxa de serviço de 15% sobre o valor total do pacote, referente aos custos de intermediação, processamento de reservas e atendimento já realizados. Esta taxa está expressamente prevista no contrato assinado no momento da reserva.

4. Cancelamento por força maior
Se a viagem for cancelada por motivo de força maior (como guerra ou desastre natural) ou por iniciativa do fornecedor, oferecemos reembolso integral ou reagendamento gratuito.

Importante: para que a dedução de custos do fornecedor e a taxa de serviço sejam válidas, o contrato assinado pelo cliente deve prever expressamente essas cláusulas. A Girassol guarda o contrato assinado e os comprovantes do fornecedor para consulta.

A “parte reembolsável” é o valor que conseguimos recuperar dos fornecedores. Serviços não reembolsáveis, como passagens aéreas já emitidas, não estão sujeitos ao teto de 20% da tabela acima, pois constituem ressarcimento de despesas reais e não multa contratual.

Para dúvidas sobre a política de cancelamento do seu pacote específico, entre em contato com a nossa equipe.""",
    },
    {
        "source_id": "faq-review-4",
        "source_category": "cancelamentos",
        "category": "booking",
        "question": "Se eu precisar cancelar a passagem aérea internacional do meu pacote, como funciona o reembolso?",
        "answer": """A passagem aérea internacional é emitida por companhias aéreas parceiras, e o reembolso segue exclusivamente a política tarifária da companhia aérea, conforme a Resolução 400/2016 da ANAC. A Girassol atua apenas como intermediária na emissão e não é a transportadora aérea, portanto não responde pelo contrato de transporte nem pode adiantar valores do próprio caixa.

Passagem aérea com tarifa reembolsável:
• Dentro de 24 horas após a emissão e com pelo menos 7 dias de antecedência do voo: reembolso integral, sem multa, conforme a ANAC.
• Após 24 horas da emissão: aplicam-se as regras tarifárias da companhia aérea. Tarifas promocionais geralmente não são reembolsáveis ou têm multa elevada.

A Girassol repassará a você exclusivamente o valor que a companhia aérea efetivamente devolver. Se a companhia aérea recusar o reembolso por tarifa não reembolsável ou prazo expirado, a Girassol não poderá reembolsar o valor da passagem aérea, pois não é a prestadora do serviço de transporte.

O valor pago pela passagem aérea é integralmente repassado à companhia aérea no momento da emissão. A Girassol não retém nenhum valor da passagem para si e, portanto, não tem ingerência sobre as políticas de reembolso das companhias aéreas.

Passagem aérea com tarifa não reembolsável (tarifas promocionais):
Não haverá devolução de nenhum valor referente à passagem aérea, conforme a política da companhia aérea. A Girassol não poderá reembolsar esse valor, pois ele já foi integralmente repassado à companhia aérea no momento da emissão.

Em todos os casos, a Girassol fornecerá a documentação necessária para que você busque seus direitos diretamente contra a companhia aérea, se assim desejar.""",
    },
    {
        "source_id": "faq-review-5",
        "source_category": "cancelamentos",
        "category": "booking",
        "question": "O que acontece se a Girassol precisar cancelar minha viagem?",
        "answer": """Se precisarmos cancelar seu tour por qualquer um dos motivos abaixo, notificaremos você o mais rápido possível:

• Número mínimo de participantes não atingido.
• Fornecedor (hotel, companhia aérea, receptivo local etc.) cancelou a reserva ou não conseguiu prestar o serviço.
• Destino em situação de insegurança ou força maior, como guerra, epidemia grave ou desastre natural, impossibilitando a viagem.
• Distúrbios políticos ou manifestações no destino que comprometam a segurança ou a viabilidade da viagem.
• Autoridades oficiais emitiram alerta de viagem ou ordem de restrição que impeça a viagem.
• A agência não conseguiu confirmar serviços essenciais, como passagens aéreas ou reservas de hotel.

Você terá direito a escolher uma das seguintes opções:
• Reembolso total de todos os valores pagos, processado em até 30 dias corridos a partir da notificação.
• Nova reserva gratuita para outra data de sua escolha, sujeita à disponibilidade.
• Crédito de viagem para uso futuro, válido por 12 meses a partir da data de cancelamento.

Nenhuma multa de cancelamento será cobrada se cancelarmos a viagem. Se os preços tiverem aumentado durante o período de validade do crédito, os novos preços serão aplicados; qualquer diferença será informada com antecedência e será de responsabilidade do viajante.

Em caso de força maior, como guerra, desastre natural ou determinação de autoridade, ofereceremos reembolso integral ou reagendamento gratuito, com condições combinadas caso a caso.""",
    },
    {
        "source_id": "faq-review-6",
        "source_category": "pacotes",
        "category": "tours",
        "question": "Qual é a sua política para crianças? Crianças recebem descontos?",
        "answer": """Sim. Oferecemos tarifas com desconto para crianças. O desconto varia conforme o tour e a idade da criança. Em geral:

• Crianças menores de 2 anos: viajam grátis*.
• Crianças de 2 a 5 anos: recebem até 50% de desconto.
• Crianças de 6 a 11 anos: recebem entre 25% e 30% de desconto.
• Crianças de 12 anos ou mais: pagam tarifa de adulto.

Observação importante: crianças de 1 a 2 anos viajam grátis, porém, se o tour incluir voos domésticos, o valor da passagem aérea será cobrado. O preço da passagem varia conforme cada pacote.

Entre em contato para saber a política exata para crianças no seu tour específico.""",
    },
    {
        "source_id": "faq-review-7",
        "source_category": "pacotes",
        "category": "tours",
        "question": "Posso personalizar meu passeio ou criar um roteiro personalizado?",
        "answer": """Com certeza! Sabemos que cada viajante é único. Por isso, todos os nossos pacotes para Egito, Jordânia, Emirados Árabes (Dubai), Turquia, Marrocos, Omã, Índia, Vietnã e Tailândia — incluindo os combinados entre esses destinos — são personalizáveis dentro das possibilidades operacionais e técnicas de cada local.

📌 Para pacotes em grupo (saídas fixas com datas determinadas):
• A personalização é limitada ao período antes do início ou após o término da viagem em grupo.
• Não é possível alterar o roteiro do grupo durante os dias do pacote, pois as atividades, o transporte e os guias são compartilhados.
• Podemos adicionar dias extras antes ou depois da viagem em grupo, com roteiro individualizado, acomodações e passeios exclusivos.
• Também podemos organizar passeios diferentes, não incluídos no roteiro original, conforme solicitado e desde que haja disponibilidade operacional.

Exemplo: você pode chegar 2 dias antes do grupo — e nós organizamos passeios à parte para você — ou estender sua estadia em um destino do Egito ou Marrocos após o término do tour.

📌 Para pacotes existentes (já prontos em nosso site) que sejam exclusivos ou privados:
Podemos modificar ou personalizar um pacote já existente conforme seus pedidos e preferências, desde que haja disponibilidade técnica e operacional. Exemplos:
• Upgrade de acomodação, de hotel padrão para luxo ou resort.
• Adicionar passeios, como balão em Luxor, Abu Simbel no Egito, Petra by Night, deserto e safári em Dubai.
• Substituir uma refeição ou atividade por outra, apenas em pacotes exclusivos ou privados.
• Incluir ou excluir um destino, como adicionar Alexandria, reduzir dias no Cairo, incluir Petra ou pernoite em tenda em Wadi Rum, ou adicionar balão na Capadócia.

Importante: em pacotes exclusivos ou privados, qualquer modificação ou personalização é possível. Em pacotes em grupo com datas fixas, não é possível substituir refeições ou atividades durante o roteiro compartilhado, pois a logística é planejada para todo o grupo.

📌 Para tours ou viagens exclusivas (100% privativas):
Aqui você tem total liberdade. Conseguimos fazer todas as modificações solicitadas, pois o roteiro é construído do zero especialmente para você.
• Criamos a viagem conforme seus pedidos e preferências: destinos, ritmo, tipo de acomodação, guia exclusivo, transporte privado e experiências especiais.
• Não há restrições de datas ou alterações, desde que sejam respeitados os prazos operacionais, como reservas de hotéis, voos domésticos e ingressos para locais de alta demanda.
• Cada alteração é orçada e apresentada claramente antes da confirmação.

Como funciona o processo de personalização?
1. Compartilhe suas preferências conosco pelo site, e-mail ou WhatsApp.
2. Trabalhe com um consultor de viagens dedicado, que preparará um roteiro detalhado ou as modificações solicitadas para sua análise.
3. Ajuste cada detalhe: upgrades, passeios extras, mudanças de data ou duração.
4. Receba um orçamento atualizado, se houver alterações financeiras, e confirme com um pequeno depósito quando estiver 100% satisfeito.

✈️ Dica profissional: se estiver considerando um destino que normalmente não combinamos com nossos roteiros, como Grécia, Chipre ou outros países, entre em contato. Cada caso será avaliado individualmente e as possibilidades serão explicadas claramente no seu roteiro personalizado.

💡 Garantia de qualidade: estamos aqui para ajudar a realizar a viagem dos seus sonhos — seja adaptando um pacote existente, criando algo novo ou apenas adicionando dias extras. Conte conosco!""",
    },
    {
        "source_id": "faq-review-8",
        "source_category": "pacotes",
        "category": "tours",
        "question": "O guia nos roteiros fala português?",
        "answer": """Sim. Colocamos guias que falam português nos nossos roteiros em destinos como Egito, Dubai (Emirados Árabes) e Jordânia. Em outros destinos, como Turquia, Marrocos, Índia, Tailândia e Vietnã, os guias podem falar português ou espanhol, conforme a disponibilidade local e o tipo de pacote escolhido.

Como cada pacote tem serviços inclusos diferentes e a disponibilidade de guias varia por destino e data, o idioma do guia é informado por escrito no roteiro comprado antes da confirmação da reserva.

Em pacotes em grupo com datas fixas, o idioma é definido pelo roteiro do grupo. Em pacotes privativos ou personalizados, verificamos a disponibilidade de guia em português e, caso não haja, informamos antes da confirmação.

Para saber o idioma do guia no seu pacote específico, entre em contato com a nossa equipe ou consulte os serviços inclusos na página do tour.""",
    },
    {
        "source_id": "faq-review-9",
        "source_category": "pacotes",
        "category": "tours",
        "question": "O que está incluído no preço do pacote?",
        "answer": """Nossos pacotes se dividem em dois tipos principais:

• Pacote completo: inclui passagens aéreas internacionais, com datas fixas de saída.
• Pacote terrestre: inclui apenas a parte terrestre + voos domésticos, se for o caso (sem passagem aérea internacional).

Cada pacote é diferente, mas, em geral, os serviços podem incluir:
• Acomodação em hotéis, resorts ou cruzeiros fluviais, conforme o roteiro.
• Transportes e transfers dentro das cidades e entre as cidades, conforme cada pacote.
• Voos domésticos em alguns destinos, conforme cada pacote.
• Ingressos para pontos turísticos, museus e locais históricos, como pirâmides, templos, museus e reservas naturais, variando conforme o roteiro e o destino.
• Refeições em hotéis e restaurantes locais, conforme cada pacote.
• Guias e orientação turística nos destinos, em português ou espanhol, conforme cada pacote.
• Recepção e assistência nas imigrações em alguns destinos, como Egito e Jordânia, conforme as regras aplicadas nos destinos e aeroportos e conforme descrito no pacote. Nos demais destinos, o ponto de encontro com o recepcionista varia conforme as regras locais: pode ser após a imigração, na porta de saída do aeroporto ou fora do aeroporto, conforme descrito no pacote.

Importante: a lista exata do que está e do que não está incluído é informada por escrito no roteiro comprado antes da confirmação. Serviços não listados, como taxas de visto, gorjetas, extras, seguro-viagem e despesas pessoais, não estão incluídos.

Para saber o que está incluído no seu pacote específico, consulte os serviços inclusos na página do tour ou entre em contato com a nossa equipe.""",
    },
    {
        "source_id": "faq-review-10",
        "source_category": "pacotes",
        "category": "tours",
        "question": "Que tipo de acomodações vocês usam?",
        "answer": """Trabalhamos exclusivamente com hotéis e resorts de categorias 4 e 5 estrelas, selecionados pela nossa equipe com base em localização segura, boa avaliação dos hóspedes e conforto. Não trabalhamos com hotéis 3 estrelas em geral.

Exceção: em destinos específicos, como acampamentos no deserto, oásis ou regiões montanhosas ou isoladas, pode não existir categoria 4 estrelas. Nesses casos, oferecemos a melhor acomodação disponível, como hotéis regionais ou ecológicos e tendas de luxo, sempre informando a categoria e as características por escrito no roteiro comprado antes da confirmação.

O padrão exato da acomodação — nome do hotel, categoria e localização — é informado no seu roteiro. Se preferir um upgrade ou uma categoria específica, avise nossa equipe para verificarmos a disponibilidade e ajustarmos o pacote.""",
    },
]


def apply_faq_review(apps, schema_editor):
    FAQ = apps.get_model("cms", "FAQ")
    FAQ.objects.all().delete()
    FAQ.objects.bulk_create(
        [FAQ(order=index, is_active=True, **item) for index, item in enumerate(FAQS, start=1)]
    )


class Migration(migrations.Migration):
    dependencies = [("cms", "0005_blog_image_attribution_and_gallery")]

    operations = [migrations.RunPython(apply_faq_review, migrations.RunPython.noop)]
