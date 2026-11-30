// CANTINEX — dados editáveis. Consulte README.md para cadastrar novos artigos.

const CATS = [
  {
    "id": "todos",
    "nome": "Todos"
  },
  {
    "id": "avaliacoes",
    "nome": "Avaliações"
  },
  {
    "id": "comportamento",
    "nome": "Comportamento"
  },
  {
    "id": "delivery",
    "nome": "Delivery"
  },
  {
    "id": "plataformas",
    "nome": "Plataformas"
  },
  {
    "id": "operacao",
    "nome": "Operação"
  },
  {
    "id": "economia",
    "nome": "Economia"
  },
  {
    "id": "politica",
    "nome": "Política"
  }
];

const LOGOS = {
  "Abrasel": {
    "name": "Abrasel",
    "url": "assets/logos/abrasel.png"
  },
  "iFood": {
    "name": "iFood",
    "url": "assets/logos/ifood.png"
  },
  "99": {
    "name": "99",
    "url": "assets/logos/99.png"
  },
  "99Food": {
    "name": "99Food",
    "url": "assets/logos/99.png"
  },
  "Reclame AQUI": {
    "name": "Reclame AQUI",
    "url": "assets/logos/reclame-aqui.png"
  },
  "Pluxee": {
    "name": "Pluxee",
    "url": "assets/logos/pluxee.png"
  },
  "Fipe": {
    "name": "Fipe",
    "url": "assets/logos/fipe.png"
  },
  "Harmo": {
    "name": "Harmo",
    "url": "https://www.google.com/s2/favicons?domain=harmo.me&sz=128"
  },
  "IBGE": {
    "name": "IBGE",
    "url": "https://seeklogo.com/images/I/instituto-brasileiro-de-geografia-e-estatistica-logo-99AA04B8B6-seeklogo.com.png"
  }
};

const ART = [
  {
    "id": "google-vitrine",
    "cat": "avaliacoes",
    "tags": [
      "avaliacoes",
      "escolha",
      "bh"
    ],
    "icon": "stars",
    "tint": "a",
    "src": "Reclame AQUI / Harmo e Abrasel",
    "title": "Antes de entrar, o cliente olha o Google",
    "sub": "96% dos consumidores entrevistados leem avaliações antes de comprar.",
    "viz": [
      {
        "type": "bars",
        "title": "Consumidores entrevistados em dois estudos",
        "items": [
          {
            "l": "Leem avaliações antes de comprar",
            "v": 96,
            "hl": true
          },
          {
            "l": "Escolhem com base nas avaliações",
            "v": 63,
            "gold": true
          }
        ]
      }
    ],
    "text": [
      "63% dos entrevistados preferem escolher estabelecimentos com base nas avaliações. O perfil do restaurante no Google funciona, portanto, como uma vitrine para novos clientes.",
      "uma boa reputação digital pode influenciar a decisão do cliente antes mesmo de ele conhecer o salão ou o cardápio."
    ],
    "recs": [
      "Manter o perfil do Google completo: horário, prato do dia, fotos dos pratos e do salão novo.",
      "Pedir aos clientes fiéis, que já são amigos da casa, que deixem uma avaliação.",
      "Acompanhar a nota toda semana, do mesmo jeito que se acompanha o caixa."
    ],
    "img": [
      "Reclame AQUI",
      "Abrasel"
    ],
    "leadSource": {
      "label": "Segundo o Reclame AQUI e a Harmo (2025),",
      "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/"
    },
    "paragraphSources": [
      {
        "label": "De acordo com a Abrasel e o Reclame AQUI (2024),",
        "url": "https://piparn.abrasel.com.br/noticias/noticias/reputacao-online-pesquisa-exclusiva240917110227/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "fontes": [
      {
        "n": "Reclame AQUI e Harmo — Decisão Local 2025",
        "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/",
        "d": "96% dos respondentes leem avaliações antes de comprar; pesquisa geral de consumo."
      },
      {
        "n": "Reclame AQUI e Abrasel — reputação online de bares e restaurantes (2024)",
        "url": "https://piparn.abrasel.com.br/noticias/noticias/reputacao-online-pesquisa-exclusiva240917110227/",
        "d": "63% dos entrevistados preferem escolher estabelecimentos com base nas avaliações."
      }
    ]
  },
  {
    "id": "nota-quatro",
    "cat": "avaliacoes",
    "tags": [
      "avaliacoes",
      "escolha",
      "nota"
    ],
    "icon": "star",
    "tint": "b",
    "src": "Reclame AQUI / Harmo",
    "title": "Nota abaixo de 4 é porta fechada",
    "sub": "nove em cada dez consumidores descartam empresas com nota abaixo de quatro estrelas no Google.",
    "viz": [
      {
        "type": "waffle",
        "on": 9,
        "total": 10,
        "txt": "<b>9 em cada 10</b> consumidores descartam empresas com nota abaixo de 4."
      },
      {
        "type": "stats",
        "items": [
          {
            "n": "43%",
            "l": "precisam ler cerca de 10 avaliações antes de escolher"
          }
        ]
      }
    ],
    "text": [
      "uma nota baixa pode eliminar um estabelecimento ainda na fase de escolha, antes que o cliente conheça o cardápio ou os preços.",
      "43% dos consumidores leem pelo menos dez avaliações antes de escolher. Por isso, a quantidade de avaliações também importa."
    ],
    "recs": [
      "Tratar a nota como um indicador do negócio, com um mínimo a proteger.",
      "Acompanhar a quantidade de avaliações, não só a média.",
      "Resolver reclamações na hora, no salão, antes que virem avaliação."
    ],
    "img": [
      "Reclame AQUI",
      "Harmo"
    ],
    "leadSource": {
      "label": "Segundo o Reclame AQUI e a Harmo (2025),",
      "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/"
    },
    "paragraphSources": [
      {
        "label": "De acordo com a mesma pesquisa,",
        "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/"
      },
      {
        "label": "O levantamento também aponta que",
        "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/"
      }
    ],
    "fontes": [
      {
        "n": "Reclame AQUI e Harmo — Decisão Local 2025",
        "url": "https://cndl.org.br/varejosa/9-em-10-consumidores-descartam-empresas-com-nota-abaixo-de-4-no-google/",
        "d": "9 em 10 descartam empresas com nota abaixo de 4; 43% leem pelo menos dez avaliações. Pesquisa geral de consumo."
      }
    ]
  },
  {
    "id": "responder-avaliacoes",
    "cat": "avaliacoes",
    "tags": [
      "avaliacoes",
      "relacionamento"
    ],
    "icon": "chat",
    "tint": "a",
    "src": "Abrasel / Harmo",
    "title": "Responder avaliação ainda é raro, e isso é uma chance",
    "sub": "apenas 27% das mais de 279 mil avaliações analisadas receberam resposta.",
    "viz": [
      {
        "type": "split",
        "title": "Avaliações respondidas pelos estabelecimentos",
        "segs": [
          {
            "l": "Respondem",
            "v": 27,
            "c": 0
          },
          {
            "l": "Não respondem",
            "v": 73,
            "c": 1
          }
        ]
      }
    ],
    "text": [
      "responder às avaliações ainda é pouco comum. Isso cria uma oportunidade de diferenciação para quem mantém contato com os clientes.",
      "responder é uma extensão natural do atendimento acolhedor que já acontece no salão."
    ],
    "recs": [
      "Responder todas as avaliações, boas e ruins, com o tom acolhedor da casa.",
      "Em reclamações: agradecer, reconhecer o problema e convidar para voltar.",
      "Definir quem responde e com que frequência, para não depender só da Marilene."
    ],
    "img": [
      "Abrasel",
      "Harmo"
    ],
    "leadSource": {
      "label": "Segundo a Abrasel e a Harmo (2025),",
      "url": "https://orn.abrasel.com.br/noticias/noticias/analise-aponta-nota-media-bares-restaurantes-google-4-3-estrelas250123094523/"
    },
    "paragraphSources": [
      {
        "label": "A pesquisa da Abrasel e da Harmo mostra que",
        "url": "https://orn.abrasel.com.br/noticias/noticias/analise-aponta-nota-media-bares-restaurantes-google-4-3-estrelas250123094523/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel e Harmo — panorama de avaliações (2025)",
        "url": "https://orn.abrasel.com.br/noticias/noticias/analise-aponta-nota-media-bares-restaurantes-google-4-3-estrelas250123094523/",
        "d": "Mais de 279 mil avaliações de 3.006 estabelecimentos; taxa de respostas de 27%."
      }
    ]
  },
  {
    "id": "almoco-com-pressa",
    "cat": "comportamento",
    "tags": [
      "almoco",
      "tempo",
      "escolha",
      "fidelizacao"
    ],
    "icon": "clock",
    "tint": "b",
    "src": "Pluxee",
    "title": "Com pouco tempo, o cliente volta onde já confia",
    "sub": "48% dos usuários de vale-refeição consomem em até três restaurantes diferentes.",
    "viz": [
      {
        "type": "stats",
        "items": [
          {
            "n": "48%",
            "l": "dos usuários consomem em até três restaurantes diferentes"
          },
          {
            "n": "Previsível",
            "l": "é o que o cliente busca: saber quanto vai gastar e quanto vai demorar"
          }
        ]
      }
    ],
    "text": [
      "o horário de almoço pré-definido favorece a escolha de estabelecimentos conhecidos. Previsibilidade de preço e de espera pode fortalecer esse hábito.",
      "manter um atendimento ágil e previsível pode favorecer a fidelização, principalmente nos dias de maior movimento."
    ],
    "recs": [
      "Tornar previsível o tempo entre o pedido e o prato na mesa, sobretudo na quinta e na sexta.",
      "Medir esse tempo por alguns dias para saber de onde se parte.",
      "Divulgar o prato do dia antes do almoço para o cliente já chegar decidido."
    ],
    "img": [
      "Pluxee"
    ],
    "leadSource": {
      "label": "Segundo a Pluxee (2024),",
      "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/"
    },
    "paragraphSources": [
      {
        "label": "De acordo com a Pluxee,",
        "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Pluxee — Vale-refeição segue com duração de 11 dias em 2024",
        "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/",
        "d": "Horário de almoço pré-definido e preferência por locais conhecidos; 48% consomem em até três restaurantes."
      }
    ]
  },
  {
    "id": "mineiro-come-fora",
    "cat": "comportamento",
    "tags": [
      "almoco",
      "minas",
      "gasto"
    ],
    "icon": "plate",
    "tint": "a",
    "src": "IBGE — POF 2017–2018",
    "title": "Mineiro gasta mais comendo fora que a média do país",
    "sub": "a alimentação fora de casa representava 32,8% das despesas com alimentação no Brasil.",
    "viz": [
      {
        "type": "bars",
        "title": "Parcela do gasto com alimentação feita fora de casa",
        "items": [
          {
            "l": "Minas Gerais",
            "v": 38.83,
            "txt": "38,83%",
            "hl": true
          },
          {
            "l": "Brasil",
            "v": 32.8,
            "txt": "32,8%",
            "gold": true
          }
        ]
      }
    ],
    "text": [
      "essa parcela atingia 38,83% no estado, acima da média nacional.",
      "o dado histórico reforça a importância de disputar a preferência de quem já tem o hábito de almoçar fora, especialmente no entorno."
    ],
    "recs": [
      "Focar em virar o almoço fixo de quem mora e trabalha no entorno.",
      "Usar esse dado na etapa de Público-Alvo para estimar a demanda do bairro."
    ],
    "img": [
      "IBGE"
    ],
    "leadSource": {
      "label": "Segundo a Pesquisa de Orçamentos Familiares do IBGE (2017–2018),",
      "url": "https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/25607-comer-fora-de-casa-consome-um-terco-das-despesas-das-familias-com-alimentacao"
    },
    "paragraphSources": [
      {
        "label": "De acordo com os resultados da POF em Minas Gerais, divulgados pelo Diário do Comércio,",
        "url": "https://diariodocomercio.com.br/economia/mineiros-usam-2808-da-renda-com-habitacao/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "IBGE — Pesquisa de Orçamentos Familiares 2017–2018",
        "url": "https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/25607-comer-fora-de-casa-consome-um-terco-das-despesas-das-familias-com-alimentacao",
        "d": "Brasil: 32,8% das despesas com alimentação fora do domicílio."
      },
      {
        "n": "Diário do Comércio — resultados da POF em Minas Gerais (2019)",
        "url": "https://diariodocomercio.com.br/economia/mineiros-usam-2808-da-renda-com-habitacao/",
        "d": "MG: 38,83% das despesas com alimentação fora do domicílio."
      }
    ]
  },
  {
    "id": "vale-no-almoco",
    "cat": "comportamento",
    "tags": [
      "almoco",
      "gasto",
      "preco",
      "minas"
    ],
    "icon": "card",
    "tint": "b",
    "src": "Pluxee (2024 e 2026)",
    "title": "O vale-refeição vai direto para o almoço",
    "sub": "40% do uso do vale-refeição ocorre no almoço.",
    "viz": [
      {
        "type": "stats",
        "items": [
          {
            "n": "40%",
            "l": "do vale é usado no almoço"
          },
          {
            "n": "13 dias",
            "l": "é quanto o vale cobre em Minas, a maior folga do país"
          },
          {
            "n": "R$ 44,69",
            "l": "é o ticket médio nacional do prato"
          }
        ]
      }
    ],
    "text": [
      "o vale-refeição é relevante para o consumo no horário de almoço. Aceitar os cartões usados pelo público pode facilitar a escolha do restaurante.",
      "o benefício cobre 13 dias úteis em Minas Gerais e o valor médio nacional da refeição é de R$ 44,69. Esse ticket serve como referência para a análise de preços."
    ],
    "recs": [
      "Confirmar se o restaurante aceita os principais cartões de vale-refeição.",
      "Levar o ticket médio para a etapa de Preço como ponto de comparação, junto com os concorrentes do Buritis."
    ],
    "img": [
      "Pluxee"
    ],
    "leadSource": {
      "label": "Segundo a Pluxee (2024),",
      "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/"
    },
    "paragraphSources": [
      {
        "label": "A pesquisa da Pluxee indica que",
        "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/"
      },
      {
        "label": "De acordo com a Pluxee (2026),",
        "url": "https://www.cnnbrasil.com.br/economia/financas/vale-refeicao-cobre-9-dias-do-mes-e-pressiona-poder-de-compra-diz-pluxee/"
      }
    ],
    "fontes": [
      {
        "n": "Pluxee — levantamento do primeiro trimestre de 2024",
        "url": "https://www.pluxee.com.br/press/vale-refeicao-segue-com-duracao-de-11-dias-em-2024/",
        "d": "40% do uso do vale-refeição no almoço."
      },
      {
        "n": "Pluxee — levantamento do primeiro semestre de 2026, via CNN Brasil",
        "url": "https://www.cnnbrasil.com.br/economia/financas/vale-refeicao-cobre-9-dias-do-mes-e-pressiona-poder-de-compra-diz-pluxee/",
        "d": "13 dias úteis em Minas Gerais e R$ 44,69 por refeição no Brasil."
      }
    ]
  },
  {
    "id": "delivery-um-terco",
    "cat": "delivery",
    "tags": [
      "delivery",
      "faturamento"
    ],
    "icon": "moto",
    "tint": "a",
    "src": "Abrasel (2025)",
    "title": "O delivery já é quase um terço do negócio do setor",
    "sub": "o delivery representa 30% do faturamento no levantamento realizado com bares e restaurantes.",
    "viz": [
      {
        "type": "split",
        "title": "Faturamento do setor por canal",
        "segs": [
          {
            "l": "Delivery 30%",
            "v": 30,
            "c": 2
          },
          {
            "l": "Salão e balcão",
            "v": 70,
            "c": 1
          }
        ]
      }
    ],
    "text": [
      "a entrega é um canal relevante de vendas. Para a casa, que já recebeu pedidos de clientes interessados em delivery, existe uma oportunidade de ampliar o atendimento.",
      "o canal precisa começar de acordo com a capacidade da cozinha, sem prejudicar o serviço do salão."
    ],
    "recs": [
      "Começar o delivery com um cardápio curto e um limite de pedidos por horário.",
      "Medir quanto o delivery acrescenta de verdade, depois das taxas e da embalagem."
    ],
    "img": [
      "Abrasel"
    ],
    "leadSource": {
      "label": "Segundo a Abrasel (2025),",
      "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/"
    },
    "paragraphSources": [
      {
        "label": "O levantamento da Abrasel indica que",
        "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel — pesquisa sobre canais de delivery (2025)",
        "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/",
        "d": "Participação do delivery no faturamento em 30% no levantamento de 2025."
      }
    ]
  },
  {
    "id": "minas-pede-mais",
    "cat": "delivery",
    "tags": [
      "delivery",
      "minas",
      "crescimento"
    ],
    "icon": "map",
    "tint": "b",
    "src": "Fipe / iFood (2025)",
    "title": "Impacto econômico do iFood cresce acima da média em Minas",
    "sub": "o impacto econômico do iFood cresceu 21,9% em Minas Gerais em 2025, ante 19% no Brasil.",
    "viz": [
      {
        "type": "bars",
        "title": "Crescimento do impacto econômico do iFood em 2025",
        "items": [
          {
            "l": "Minas Gerais",
            "v": 21.9,
            "txt": "21,9%",
            "hl": true
          },
          {
            "l": "Brasil",
            "v": 19,
            "txt": "19%",
            "gold": true
          }
        ]
      }
    ],
    "text": [
      "o impacto econômico da plataforma avançou em Minas acima da média nacional. Esse indicador reforça a relevância do canal no estado, sem equivaler ao crescimento do número de pedidos.",
      "o cenário favorece avaliar um teste de delivery em pequena escala e acompanhar o desempenho no Buritis."
    ],
    "recs": [
      "Avaliar um teste de delivery em pequena escala.",
      "Acompanhar pedidos e margem no Buritis, na etapa de Concorrentes."
    ],
    "img": [
      "iFood",
      "Fipe"
    ],
    "leadSource": {
      "label": "Segundo estudo da Fipe e do iFood,",
      "url": "https://www.otempo.com.br/economia/2026/9/18/ifood-pretende-investir-r-1-8-bilhao-no-delivery-em-minas"
    },
    "paragraphSources": [
      {
        "label": "Os dados da Fipe e do iFood indicam que",
        "url": "https://www.otempo.com.br/economia/2026/9/18/ifood-pretende-investir-r-1-8-bilhao-no-delivery-em-minas"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Fipe/iFood — impacto econômico de 2025, via O Tempo",
        "url": "https://www.otempo.com.br/economia/2026/9/18/ifood-pretende-investir-r-1-8-bilhao-no-delivery-em-minas",
        "d": "Impacto econômico do iFood em 2025: crescimento de 21,9% em Minas Gerais e de 19% no Brasil."
      }
    ]
  },
  {
    "id": "marmita-campea",
    "cat": "delivery",
    "tags": [
      "delivery",
      "minas",
      "cardapio",
      "massas"
    ],
    "icon": "box",
    "tint": "a",
    "src": "Fipe / iFood (2025)",
    "title": "Marmita está entre as três mais pedidas em Minas",
    "sub": "a marmita foi a terceira categoria mais pedida em Minas Gerais em 2025, à frente da culinária italiana.",
    "viz": [
      {
        "type": "rank",
        "title": "Comidas mais pedidas no delivery em Minas",
        "items": [
          {
            "p": "1º",
            "l": "Hambúrguer"
          },
          {
            "p": "2º",
            "l": "Açaí"
          },
          {
            "p": "3º",
            "l": "Marmita",
            "hl": true,
            "nt": "comida do dia a dia"
          },
          {
            "p": "…",
            "l": "Comida italiana",
            "nt": "abaixo da marmita"
          }
        ],
        "note": "Ranking do iFood em Minas Gerais, dados de 2025."
      }
    ],
    "text": [
      "a comida do dia a dia tem espaço entre as preferências dos consumidores mineiros, o que conversa com a especialidade do restaurante.",
      "além de testar massas, vale aproveitar o cardápio de almoço que a cozinha já domina e comparar os resultados dos dois formatos."
    ],
    "recs": [
      "Testar o almoço do dia também em formato de marmita no delivery.",
      "Comparar os dois testes, massas e marmita, em pedidos e margem antes de decidir.",
      "No aplicativo, manter um cardápio enxuto, focado em poucos itens."
    ],
    "img": [
      "iFood",
      "Fipe"
    ],
    "leadSource": {
      "label": "Segundo a Fipe e o iFood,",
      "url": "https://diariodocomercio.com.br/economia/ifood-pedidos-minas-gerais/"
    },
    "paragraphSources": [
      {
        "label": "O ranking do iFood mostra que",
        "url": "https://diariodocomercio.com.br/economia/ifood-pedidos-minas-gerais/"
      },
      {
        "label": "Na prática,"
      }
    ],
    "fontes": [
      {
        "n": "Fipe/iFood — pedidos de Minas em 2025, via Diário do Comércio",
        "url": "https://diariodocomercio.com.br/economia/ifood-pedidos-minas-gerais/",
        "d": "Hambúrguer, açaí e marmita lideram o ranking; culinária italiana aparece abaixo."
      }
    ]
  },
  {
    "id": "jantar-e-almoco",
    "cat": "delivery",
    "tags": [
      "delivery",
      "horario",
      "massas",
      "almoco"
    ],
    "icon": "moon",
    "tint": "b",
    "src": "iFood — hábitos de consumo",
    "title": "O jantar ainda manda, mas o almoço está crescendo",
    "sub": "o jantar registrou cerca do dobro de pedidos do almoço.",
    "viz": [
      {
        "type": "bars",
        "title": "Pedidos de delivery por refeição",
        "items": [
          {
            "l": "Jantar",
            "v": 100,
            "txt": "cerca de 2× o almoço",
            "hl": true
          },
          {
            "l": "Almoço",
            "v": 50,
            "txt": "1× (referência)"
          }
        ],
        "note": "Comparação relativa da retrospectiva de 2025; não representa volumes absolutos."
      }
    ],
    "text": [
      "a proposta de vender massas à noite coincide com o horário mais forte do delivery.",
      "o almoço também vem ganhando espaço. Para o restaurante, esse horário tem a vantagem de contar com a cozinha já em funcionamento."
    ],
    "recs": [
      "Avaliar os dois horários antes de escolher onde concentrar o delivery.",
      "Considerar o esforço da equipe: abrir à noite estende o dia de trabalho."
    ],
    "img": [
      "iFood"
    ],
    "leadSource": {
      "label": "Segundo a retrospectiva do iFood de 2025,",
      "url": "https://www.cnnbrasil.com.br/economia/money/tecnologia/o-que-voce-mais-comeu-em-2025-ifood-faz-retrospectiva-de-delivery/"
    },
    "paragraphSources": [
      {
        "label": "Os dados do iFood indicam que",
        "url": "https://www.cnnbrasil.com.br/economia/money/tecnologia/o-que-voce-mais-comeu-em-2025-ifood-faz-retrospectiva-de-delivery/"
      },
      {
        "label": "De acordo com o levantamento de hábitos de consumo do iFood (2026),",
        "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/"
      }
    ],
    "fontes": [
      {
        "n": "iFood — retrospectiva 2025, via CNN Brasil",
        "url": "https://www.cnnbrasil.com.br/economia/money/tecnologia/o-que-voce-mais-comeu-em-2025-ifood-faz-retrospectiva-de-delivery/",
        "d": "Jantar teve cerca do dobro de pedidos do almoço."
      },
      {
        "n": "iFood — hábitos de consumo 2024–2026, via Central do Varejo",
        "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/",
        "d": "Jantar mantém a liderança, com mudanças na participação das refeições."
      }
    ]
  },
  {
    "id": "fim-de-semana",
    "cat": "delivery",
    "tags": [
      "delivery",
      "horario",
      "fim-de-semana",
      "rh"
    ],
    "icon": "cal",
    "tint": "a",
    "src": "iFood (2026)",
    "title": "O fim de semana é quando o delivery acontece",
    "sub": "os pedidos aumentam cerca de 37% de sexta a domingo, em relação aos demais dias da semana.",
    "viz": [
      {
        "type": "week",
        "hl": [
          4,
          5,
          6
        ]
      },
      {
        "type": "stats",
        "items": [
          {
            "n": "+37%",
            "l": "de pedidos entre sexta e domingo"
          }
        ]
      }
    ],
    "text": [
      "o fim de semana é um período relevante para o delivery. Isso favorece a realização de um teste de abertura aos sábados ou domingos.",
      "é importante dimensionar a equipe antes de ampliar o horário, de modo a preservar a qualidade do atendimento."
    ],
    "recs": [
      "Usar os dados do teste de fim de semana para decidir entre sábado e domingo.",
      "Planejar a equipe antes de abrir, ligando essa decisão à etapa de RH."
    ],
    "img": [
      "iFood"
    ],
    "leadSource": {
      "label": "Segundo o iFood (2026),",
      "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/"
    },
    "paragraphSources": [
      {
        "label": "O levantamento do iFood reforça que",
        "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "iFood — hábitos de consumo 2024–2026, via Central do Varejo",
        "url": "https://centraldovarejo.com.br/habitos-de-consumo-no-delivery-mudam-no-brasil-aponta-ifood/",
        "d": "Cerca de 37% mais pedidos de sexta a domingo que nos demais dias."
      }
    ]
  },
  {
    "id": "ifood-e-99",
    "cat": "plataformas",
    "tags": [
      "plataformas",
      "delivery",
      "taxas",
      "bh"
    ],
    "icon": "phone",
    "tint": "b",
    "src": "Abrasel / Itatiaia / InvestNews",
    "title": "O iFood está em quase todo lugar, e a 99 está chegando",
    "sub": "o iFood está presente em 99,1% dos estabelecimentos pesquisados que utilizam apps de entrega, enquanto a 99Food alcança 23,1%.",
    "viz": [
      {
        "type": "bars",
        "title": "Presença nos restaurantes",
        "items": [
          {
            "l": "iFood",
            "v": 99.1,
            "txt": "99,1%",
            "hl": true
          },
          {
            "l": "99Food",
            "v": 23.1,
            "txt": "23,1%",
            "gold": true
          }
        ]
      },
      {
        "type": "stats",
        "items": [
          {
            "n": "80%",
            "l": "do mercado de delivery está no iFood"
          }
        ]
      }
    ],
    "text": [
      "o iFood tem presença mais ampla entre os estabelecimentos que utilizam aplicativos. A escolha entre as plataformas deve considerar também as taxas e a margem por prato.",
      "a chegada da 99Food a Belo Horizonte envolveu investimento de R$ 100 milhões na operação regional. Para o restaurante, vale comparar as condições de entrada das duas plataformas."
    ],
    "recs": [
      "Conferir as taxas reais das duas plataformas nas fontes oficiais.",
      "Fazer a conta por prato: preço, taxa, embalagem e o que sobra.",
      "Medir pedidos e margem da 99Food num período de teste antes de decidir pelo iFood."
    ],
    "img": [
      "Abrasel"
    ],
    "leadSource": {
      "label": "Segundo a Abrasel (2026),",
      "url": "https://bareserestaurantes.com.br/vendas/concorrencia-apps-delivery-ifood-keeta-99food"
    },
    "paragraphSources": [
      {
        "label": "O levantamento da Abrasel aponta que",
        "url": "https://bareserestaurantes.com.br/vendas/concorrencia-apps-delivery-ifood-keeta-99food"
      },
      {
        "label": "Segundo a Itatiaia (2025),",
        "url": "https://www.itatiaia.com.br/economia/negocios/guerra-dos-deliverys-chega-em-bh-com-inicio-da-operacao-da-99food/"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel — levantamento de abril de 2026, via Bares & Restaurantes",
        "url": "https://bareserestaurantes.com.br/vendas/concorrencia-apps-delivery-ifood-keeta-99food",
        "d": "99,1% iFood e 23,1% 99Food entre estabelecimentos que usam apps de entrega."
      },
      {
        "n": "Itatiaia — lançamento da 99Food em BH (2025)",
        "url": "https://www.itatiaia.com.br/economia/negocios/guerra-dos-deliverys-chega-em-bh-com-inicio-da-operacao-da-99food/",
        "d": "Investimento de R$ 100 milhões na operação na região."
      },
      {
        "n": "InvestNews — participação de mercado (2026)",
        "url": "https://investnews.com.br/negocios/ifood-estrategia-servicos/",
        "d": "Estimativa de 80% para iFood."
      }
    ]
  },
  {
    "id": "canais-proprios",
    "cat": "plataformas",
    "tags": [
      "plataformas",
      "delivery",
      "whatsapp",
      "relacionamento",
      "taxas"
    ],
    "icon": "talk",
    "tint": "a",
    "src": "Abrasel (2025)",
    "title": "Nem todo pedido precisa passar por aplicativo",
    "sub": "46% do faturamento do delivery vem de canais próprios, como WhatsApp, site, aplicativo próprio e telefone.",
    "viz": [
      {
        "type": "split",
        "title": "Faturamento do delivery por canal",
        "segs": [
          {
            "l": "Canais próprios",
            "v": 46,
            "c": 2
          },
          {
            "l": "Aplicativos",
            "v": 54,
            "c": 0
          }
        ],
        "note": "Canais próprios: WhatsApp, app/site próprio e telefone."
      }
    ],
    "text": [
      "o WhatsApp sozinho representa 26% do faturamento do delivery. O pedido direto pode reduzir a dependência das comissões dos marketplaces.",
      "o relacionamento próximo com a clientela torna o WhatsApp um canal natural para divulgar o prato do dia e receber pedidos."
    ],
    "recs": [
      "Montar uma lista de transmissão no WhatsApp com o prato do dia.",
      "Avaliar investir em anúncios no Instagram que levem ao WhatsApp, como alternativa ao aplicativo.",
      "Usar os aplicativos para trazer cliente novo e o WhatsApp para manter quem já é da casa."
    ],
    "img": [
      "Abrasel"
    ],
    "leadSource": {
      "label": "Segundo a Abrasel (2025),",
      "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/"
    },
    "paragraphSources": [
      {
        "label": "O levantamento da Abrasel mostra que",
        "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel — pesquisa sobre canais de delivery (2025)",
        "url": "https://rs.abrasel.com.br/noticias/noticias/whatsapp-representa-26-do-faturamento-delivery-bares-restaurantes250317091949/",
        "d": "WhatsApp 26%, app/site próprio 12%, telefone 8% e marketplaces 54%."
      }
    ]
  },
  {
    "id": "pico-delivery",
    "cat": "operacao",
    "tags": [
      "operacao",
      "delivery",
      "tempo",
      "rh"
    ],
    "icon": "fire",
    "tint": "b",
    "src": "Abrasel / 99Food (2026)",
    "title": "Na hora do pico, o delivery é o primeiro a sofrer",
    "sub": "35% dos empresários entrevistados relatam perda de qualidade nos horários de pico e 69% não utilizam sistema de planejamento da produção do delivery.",
    "viz": [
      {
        "type": "stats",
        "items": [
          {
            "n": "35%",
            "l": "dos restaurantes perdem qualidade no horário de pico"
          },
          {
            "n": "69%",
            "l": "não usam nenhum sistema para planejar a produção do delivery"
          }
        ]
      }
    ],
    "text": [
      "a operação pode enfrentar dificuldades quando a demanda aumenta. A organização da produção ajuda a proteger a qualidade do serviço.",
      "preservar a qualidade da comida é mais importante do que aceitar todos os pedidos. Limites por horário e uma rotina de preparo podem ajudar."
    ],
    "recs": [
      "Definir um limite de pedidos de delivery por horário.",
      "Separar a produção do delivery da do salão, nem que seja em horários diferentes.",
      "Registrar o tempo de preparo, que já é uma métrica do Lean Canvas."
    ],
    "img": [
      "Abrasel",
      "99Food"
    ],
    "leadSource": {
      "label": "Segundo pesquisa da Abrasel encomendada pela 99Food (2026),",
      "url": "https://pi.abrasel.com.br/noticias/noticias/aplicativos-geram-58-das-vendas-por-delivery-mas-operacao-fisica-dos-restaurantes-nao-acompanha-avanco-digital260921040142/"
    },
    "paragraphSources": [
      {
        "label": "O levantamento da Abrasel e da 99Food aponta que",
        "url": "https://pi.abrasel.com.br/noticias/noticias/aplicativos-geram-58-das-vendas-por-delivery-mas-operacao-fisica-dos-restaurantes-nao-acompanha-avanco-digital260921040142/"
      },
      {
        "label": "Para o restaurante,"
      }
    ],
    "fontes": [
      {
        "n": "Abrasel — Capacidade Operacional do Delivery (agosto de 2026), a pedido da 99Food",
        "url": "https://pi.abrasel.com.br/noticias/noticias/aplicativos-geram-58-das-vendas-por-delivery-mas-operacao-fisica-dos-restaurantes-nao-acompanha-avanco-digital260921040142/",
        "d": "35% relatam perda de qualidade no pico; 69% não utilizam sistema de planejamento. Amostra não probabilística de 1.710 empresários."
      }
    ]
  }
];

const SOON = [
  {
    "id": "soon-eco",
    "cat": "economia",
    "icon": "coin",
    "tint": "a",
    "title": "Cozinhar em casa ficou mais caro que comer fora?"
  },
  {
    "id": "soon-pol",
    "cat": "politica",
    "icon": "law",
    "tint": "b",
    "title": "Fim da escala 6x1: o que muda para quem contrata"
  }
];
