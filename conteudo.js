/* Retrospectiva 2026 · Guarapuava 207 anos — conteúdo do site

   VÍDEOS DA SÉRIE
   Cole o link do Vimeo entre as aspas da semana certa e salve o arquivo.
   Funcionam: "https://vimeo.com/123456789" ou, para vídeo não listado, "https://vimeo.com/123456789/abc123def0".
   Enquanto o link estiver vazio, o site mostra "Estreia em DD/MM".
*/
window.VIDEOS = {
  "semana-1-a": "",         // 10/12 · Políticas para as Mulheres · Casa do Artesanato, na Praça 9 de Dezembro
  "semana-1-b": "",         // 11/12 · Educação · Formaturas do PROERD e Justiça e Cidadania
  "semana-2-a": "",         // 15/12 · Agricultura · Compra direta da agricultura familiar
  "semana-2-b": "",         // 17/12 · Meio Ambiente, Assistência Social · Feira Sustentável
  "semana-3-a": "",         // 22/12 · Saúde · Mamãe-Guará e Centro de Saúde da Mulher
  "semana-3-b": "",         // 23/12 · Assistência Social · Central do Cadastro Único
  "semana-4-a": "",         // 29/12 · Cultura · Teatro cheio, oficinas e PNAB
  "semana-4-b": "",         // 30/12 · Esporte e Recreação · Escolinhas gratuitas e JESP
  "semana-5-a": "",         // 05/01 · Assistência Social, Inovação · Viaja Mais Paraná e 60+ Conectando Gerações
  "semana-5-b": "",         // 07/01 · Saúde, Procon · Telessaúde, mutirões e orientação ao consumidor
  "semana-6-a": "",         // 12/01 · Planejamento e Urbanismo, Habitação · Projetos para crescer e moradias entregues
  "semana-6-b": "",         // 14/01 · Defesa Social e Mobilidade, Meio Ambiente · Prevenção, trânsito e coleta seletiva
  "semana-7-a": "",         // 19/01 · Inovação, Educação · Coworking, Inova 3D, Guarabot e lousas digitais
  "semana-7-b": "",         // 21/01 · Administração, Ouvidoria · Processos digitais e Ouvidoria 156
};

/* Data exibida no rodapé como "Atualizado em". Use o formato AAAA-MM-DD. */
window.ATUALIZADO = "2026-12-07";

/* Textos, números e secretarias. Para um tópico novo, copie um bloco existente e ajuste. */
window.CONTEUDO = {
 "numeros": [
  {
   "valor": "20 mil+",
   "rotulo": "crianças e adolescentes nas escolinhas gratuitas de esporte",
   "sec": "esporte"
  },
  {
   "valor": "152.971",
   "rotulo": "doses de vacina aplicadas",
   "sec": "saude"
  },
  {
   "valor": "10 mil+",
   "rotulo": "atendimentos na nova Central do Cadastro Único",
   "sec": "assistencia-social"
  },
  {
   "valor": "99",
   "rotulo": "moradias entregues a famílias de baixa renda",
   "sec": "habitacao"
  },
  {
   "valor": "R$ 153,9 mi",
   "rotulo": "em projetos estruturados para obras e serviços",
   "sec": "planejamento"
  },
  {
   "valor": "260 mil",
   "rotulo": "visitas ao Teatro Municipal",
   "sec": "cultura"
  },
  {
   "valor": "7.500",
   "rotulo": "manifestações na Ouvidoria, quase 90% encerradas",
   "sec": "ouvidoria"
  },
  {
   "valor": "3.731",
   "rotulo": "cestas de alimentos da Feira Sustentável",
   "sec": "agricultura"
  },
  {
   "valor": "2.564",
   "rotulo": "alunos no programa Justiça e Cidadania",
   "sec": "educacao"
  },
  {
   "valor": "1.172",
   "rotulo": "atendimentos no Centro de Referência da Mulher no 1º semestre",
   "sec": "mulheres"
  },
  {
   "valor": "2 mil+",
   "rotulo": "animais castrados pelo Castrapet",
   "sec": "meio-ambiente"
  },
  {
   "valor": "1.516",
   "rotulo": "inscrições no JOGA 2026",
   "sec": "administracao"
  }
 ],
 "temas": [
  {
   "n": 1,
   "titulo": "Orgulho Local & Juventude",
   "sub": "O talento de quem faz a cidade e jovens que aprendem cidadania na escola.",
   "cor": "orange",
   "foto": "fotos/semana-1",
   "alt": "Famílias reunidas em um parque de Guarapuava em dia de evento",
   "blocos": [
    {
     "key": "semana-1-a",
     "data": "2026-12-10",
     "secs": [
      "mulheres"
     ],
     "titulo": "Casa do Artesanato, na Praça 9 de Dezembro",
     "texto": "Aberta em maio, reúne 26 artesãs e artesãos e virou ponto fixo para expor e vender a produção local, no coração da cidade.",
     "nums": [
      {
       "valor": "26",
       "rotulo": "artesãs e artesãos"
      },
      {
       "valor": "maio",
       "rotulo": "inauguração"
      }
     ]
    },
    {
     "key": "semana-1-b",
     "data": "2026-12-11",
     "secs": [
      "educacao"
     ],
     "titulo": "Formaturas do PROERD e Justiça e Cidadania",
     "texto": "Em 2026, 1.678 estudantes se formaram no PROERD, 685 deles em dezembro. O Justiça e Cidadania levou noções de direitos e deveres a 2.564 alunos do 5º ano.",
     "nums": [
      {
       "valor": "1.678",
       "rotulo": "formandos no PROERD"
      },
      {
       "valor": "2.564",
       "rotulo": "alunos no Justiça e Cidadania"
      }
     ]
    }
   ]
  },
  {
   "n": 2,
   "titulo": "Segurança Alimentar & Campo",
   "sub": "Do campo à mesa de quem mais precisa.",
   "cor": "green",
   "foto": "fotos/semana-2",
   "alt": "Manhã de geada no campo, com araucárias e um galpão ao fundo",
   "blocos": [
    {
     "key": "semana-2-a",
     "data": "2026-12-15",
     "secs": [
      "agricultura"
     ],
     "titulo": "Compra direta da agricultura familiar",
     "texto": "O Programa Municipal de Aquisição de Alimentos comprou R$ 466,5 mil de 72 agricultores familiares. A nova Classificadora de Ovos inspeciona os ovos caipiras de oito produtores, que abastecem a merenda escolar.",
     "nums": [
      {
       "valor": "R$ 466,5 mil",
       "rotulo": "em compras diretas"
      },
      {
       "valor": "72",
       "rotulo": "agricultores familiares"
      }
     ]
    },
    {
     "key": "semana-2-b",
     "data": "2026-12-17",
     "secs": [
      "meio-ambiente",
      "assistencia-social"
     ],
     "titulo": "Feira Sustentável",
     "texto": "Reformulada por Agricultura, Meio Ambiente e Assistência Social, a feira atende 120 famílias por semana, distribuiu 3.731 cestas em 62 edições e recolheu 15,58 toneladas de recicláveis.",
     "nums": [
      {
       "valor": "120",
       "rotulo": "famílias por semana"
      },
      {
       "valor": "15,58 t",
       "rotulo": "de recicláveis"
      }
     ]
    }
   ]
  },
  {
   "n": 3,
   "titulo": "Cuidado, Acolhimento & Família",
   "sub": "Cuidado que chega às famílias, do pós-parto ao Cadastro Único.",
   "cor": "lblue",
   "foto": "fotos/semana-3",
   "alt": "Famílias fazendo piquenique em um parque da cidade",
   "blocos": [
    {
     "key": "semana-3-a",
     "data": "2026-12-22",
     "secs": [
      "saude"
     ],
     "titulo": "Mamãe-Guará e Centro de Saúde da Mulher",
     "texto": "O Mamãe-Guará fez 2.104 visitas a mães no pós-parto imediato e organiza o primeiro atendimento do bebê. O Centro de Saúde da Mulher somou 6.580 consultas de ginecologia e obstetrícia até outubro.",
     "nums": [
      {
       "valor": "2.104",
       "rotulo": "visitas no pós-parto"
      },
      {
       "valor": "6.580",
       "rotulo": "consultas até outubro"
      }
     ]
    },
    {
     "key": "semana-3-b",
     "data": "2026-12-23",
     "secs": [
      "assistencia-social"
     ],
     "titulo": "Central do Cadastro Único",
     "texto": "Inaugurada em maio, a Central passou de 10 mil atendimentos em cinco meses, cerca de 160 por dia. Todo mês, mais de R$ 9,7 milhões do Bolsa Família chegam às famílias e movimentam a economia local.",
     "nums": [
      {
       "valor": "10 mil+",
       "rotulo": "atendimentos"
      },
      {
       "valor": "R$ 9,7 mi",
       "rotulo": "por mês às famílias"
      }
     ]
    }
   ]
  },
  {
   "n": 4,
   "titulo": "Cultura, Esporte & Lazer",
   "sub": "Palco, quadra e encontro: um ano de arte e esporte.",
   "cor": "yellow",
   "foto": "fotos/semana-4",
   "alt": "Grupo de dança tradicional se apresentando ao ar livre",
   "blocos": [
    {
     "key": "semana-4-a",
     "data": "2026-12-29",
     "secs": [
      "cultura"
     ],
     "titulo": "Teatro cheio, oficinas e PNAB",
     "texto": "O Teatro Municipal recebeu 200 eventos e cerca de 260 mil visitas. As oficinas culturais reuniram 500 pessoas, 400 delas crianças, e a PNAB destinou mais de R$ 750 mil a 52 projetos.",
     "nums": [
      {
       "valor": "200",
       "rotulo": "eventos no Teatro"
      },
      {
       "valor": "R$ 750 mil+",
       "rotulo": "para 52 projetos"
      }
     ]
    },
    {
     "key": "semana-4-b",
     "data": "2026-12-30",
     "secs": [
      "esporte"
     ],
     "titulo": "Escolinhas gratuitas e JESP",
     "texto": "Mais de 20 mil crianças e adolescentes passaram pelas escolinhas de iniciação esportiva. O JESP reuniu mais de 8 mil estudantes de 63 instituições, em 55 modalidades.",
     "nums": [
      {
       "valor": "20 mil+",
       "rotulo": "nas escolinhas"
      },
      {
       "valor": "8 mil+",
       "rotulo": "estudantes no JESP"
      }
     ]
    }
   ]
  },
  {
   "n": 5,
   "titulo": "Cuidado com a Melhor Idade",
   "sub": "Começo de ano com saúde, autonomia e convivência.",
   "cor": "brown",
   "foto": "fotos/semana-5",
   "alt": "Rio e ponte férrea cercados de mata no interior do município",
   "blocos": [
    {
     "key": "semana-5-a",
     "data": "2027-01-05",
     "secs": [
      "assistencia-social",
      "inovacao"
     ],
     "titulo": "Viaja Mais Paraná e 60+ Conectando Gerações",
     "texto": "Cerca de 1.160 idosos viajaram com o Viaja Mais Paraná, ao Salto São Francisco e ao Parque Histórico de Carambeí. No 60+ Conectando Gerações, 60 idosos aprenderam a usar o celular com segurança e a evitar golpes.",
     "nums": [
      {
       "valor": "1.160",
       "rotulo": "idosos em viagens"
      },
      {
       "valor": "60",
       "rotulo": "idosos no 60+"
      }
     ]
    },
    {
     "key": "semana-5-b",
     "data": "2027-01-07",
     "secs": [
      "saude",
      "procon"
     ],
     "titulo": "Telessaúde, mutirões e orientação ao consumidor",
     "texto": "Oito unidades de saúde ganharam telessaúde, com exames perto de casa, e os mutirões somaram 5.667 atendimentos de oftalmologia. O Procon levou orientação às pessoas idosas; os empréstimos consignados estão entre as principais reclamações do ano.",
     "nums": [
      {
       "valor": "8",
       "rotulo": "unidades com telessaúde"
      },
      {
       "valor": "5.667",
       "rotulo": "atendimentos de oftalmologia"
      }
     ]
    }
   ]
  },
  {
   "n": 6,
   "titulo": "Cidade que Cresce & Protege",
   "sub": "Obras, moradia e prevenção.",
   "cor": "indigo",
   "foto": "fotos/semana-6",
   "alt": "Vista aérea do centro de Guarapuava",
   "blocos": [
    {
     "key": "semana-6-a",
     "data": "2027-01-12",
     "secs": [
      "planejamento",
      "habitacao"
     ],
     "titulo": "Projetos para crescer e moradias entregues",
     "texto": "O Planejamento estruturou R$ 153,9 milhões em projetos, com R$ 26,5 milhões em obras já iniciadas, como a Trincheira da PR-466. Na Habitação, 99 famílias receberam a casa própria em janeiro.",
     "nums": [
      {
       "valor": "R$ 153,9 mi",
       "rotulo": "em projetos"
      },
      {
       "valor": "99",
       "rotulo": "moradias entregues"
      }
     ]
    },
    {
     "key": "semana-6-b",
     "data": "2027-01-14",
     "secs": [
      "defesa-social",
      "meio-ambiente"
     ],
     "titulo": "Prevenção, trânsito e coleta seletiva",
     "texto": "A Defesa Civil acolheu 52 famílias atingidas por granizo e vendavais. Foram mais de 390 ordens de serviço de sinalização viária, e a coleta seletiva voltou às ruas em 10 de agosto.",
     "nums": [
      {
       "valor": "52",
       "rotulo": "famílias acolhidas"
      },
      {
       "valor": "390+",
       "rotulo": "ordens de sinalização"
      }
     ]
    }
   ]
  },
  {
   "n": 7,
   "titulo": "Futuro, Inovação & Atendimento Ágil",
   "sub": "Gestão moderna, inovação e atendimento mais rápido.",
   "cor": "navy",
   "foto": "fotos/semana-7",
   "alt": "Mata de araucárias com os prédios da cidade ao fundo, ao entardecer",
   "blocos": [
    {
     "key": "semana-7-a",
     "data": "2027-01-19",
     "secs": [
      "inovacao",
      "educacao"
     ],
     "titulo": "Coworking, Inova 3D, Guarabot e lousas digitais",
     "texto": "O Coworking Municipal passou de 600 atendimentos desde junho. O Inova 3D capacitou 170 alunos, o Guarabot levou robótica a 40 estudantes e as escolas receberam lousas digitais e kits de robótica.",
     "nums": [
      {
       "valor": "600+",
       "rotulo": "atendimentos no Coworking"
      },
      {
       "valor": "170",
       "rotulo": "alunos no Inova 3D"
      }
     ]
    },
    {
     "key": "semana-7-b",
     "data": "2027-01-21",
     "secs": [
      "administracao",
      "ouvidoria"
     ],
     "titulo": "Processos digitais e Ouvidoria 156",
     "texto": "Os arquivos do Departamento de Pessoal foram digitalizados e 811 inscrições em capacitações qualificaram os servidores. A Ouvidoria recebeu 7.500 manifestações e encerrou quase 90% delas.",
     "nums": [
      {
       "valor": "7.500",
       "rotulo": "manifestações"
      },
      {
       "valor": "89%",
       "rotulo": "encerradas"
      }
     ]
    }
   ]
  }
 ],
 "estacoes": [
  {
   "foto": "fotos/estacao-1",
   "legenda": "Manhã de neblina no lago",
   "alt": "Ponte pênsil de madeira sobre o lago em uma manhã de neblina"
  },
  {
   "foto": "fotos/estacao-2",
   "legenda": "A neve de 2013",
   "alt": "Parque coberto de neve à beira de um lago, com pessoas caminhando"
  },
  {
   "foto": "fotos/estacao-3",
   "legenda": "Beija-flor entre as cerejeiras",
   "alt": "Beija-flor em voo diante de galhos de cerejeira florida"
  },
  {
   "foto": "fotos/estacao-4",
   "legenda": "Geada no amanhecer do interior",
   "alt": "Vale com campos cobertos de geada e mata de araucárias"
  },
  {
   "foto": "fotos/estacao-5",
   "legenda": "Pica-pau-do-campo na neve",
   "alt": "Pica-pau-do-campo caminhando sobre a neve"
  },
  {
   "foto": "fotos/estacao-6",
   "legenda": "Inverno de 2013",
   "alt": "Casa de madeira amarela com o gramado coberto de neve"
  }
 ],
 "futuro": [
  {
   "sec": "habitacao",
   "titulo": "300 novas moradias",
   "texto": "Início das obras, com a construtora já selecionada."
  },
  {
   "sec": "meio-ambiente",
   "titulo": "UVR em funcionamento",
   "texto": "Unidade de Valorização de Recicláveis com conclusão prevista para junho de 2027, base de trabalho para 35 famílias."
  },
  {
   "sec": "planejamento",
   "titulo": "Mercado Municipal",
   "texto": "R$ 20,5 milhões previstos, entre os 19 convênios que aguardam liberação do Estado."
  },
  {
   "sec": "saude",
   "titulo": "Upinha Pediátrica e SAMU",
   "texto": "Obras em andamento: R$ 5,7 milhões na Upinha e a nova estrutura do SAMU."
  },
  {
   "sec": "agricultura",
   "titulo": "Estradas e água no campo",
   "texto": "Pavimentação da Palmeirinha, Junqueira e Covó e conclusão das redes de água em quatro comunidades."
  },
  {
   "sec": "administracao",
   "titulo": "Novo concurso público",
   "texto": "Encaminhamentos para recompor o quadro de servidores."
  },
  {
   "sec": "mulheres",
   "titulo": "Plano Municipal 2027/2031",
   "texto": "Plano de Políticas Públicas para as Mulheres em implementação."
  },
  {
   "sec": "educacao",
   "titulo": "Novos CMEIs e quadras",
   "texto": "Unidades de educação infantil em cinco localidades e cinco quadras cobertas em planejamento."
  },
  {
   "sec": "habitacao",
   "titulo": "Mais de mil imóveis regularizados",
   "texto": "Novas leis permitem transferir a titularidade dos imóveis para os moradores."
  },
  {
   "sec": "inovacao",
   "titulo": "Drones, fotografia e IA",
   "texto": "Novos cursos de qualificação para a população."
  },
  {
   "sec": "assistencia-social",
   "titulo": "Nova fase do Viaja Mais",
   "texto": "Mais viagens para a população idosa."
  },
  {
   "sec": "esporte",
   "titulo": "Plano Decenal do Esporte",
   "texto": "Diretrizes para os próximos dez anos começam a valer."
  }
 ],
 "secretarias": [
  {
   "id": "administracao",
   "nome": "Administração",
   "orgao": "Secretaria Municipal de Administração",
   "cor": "navy",
   "titulo": "Valorização dos servidores e modernização administrativa marcam as ações da Secretaria de Administração em 2026",
   "linha": "Entre os destaques do ano estão o JOGA 2026, a digitalização de documentos, a capacitação profissional e a ampliação das oportunidades de ingresso no serviço público.",
   "numeros": [
    {
     "valor": "1.516",
     "rotulo": "inscrições no JOGA 2026, em 21 modalidades"
    },
    {
     "valor": "811",
     "rotulo": "inscrições em capacitações para servidores"
    },
    {
     "valor": "78",
     "rotulo": "servidores efetivos admitidos por concurso"
    },
    {
     "valor": "283",
     "rotulo": "estagiários admitidos e ativos"
    }
   ],
   "destaques": [
    "JOGA 2026, de 26 de outubro a 14 de novembro: seis equipes, mais de 7 toneladas arrecadadas e 78 doações de sangue.",
    "RH em Movimento, com pilates, ações do Dia Internacional da Mulher e atendimentos de nutrição, fisioterapia e auriculoterapia.",
    "Arquivos físicos do Departamento de Pessoal digitalizados e fluxos revistos para eliminar etapas desnecessárias.",
    "Apoio na elaboração de mais de 170 projetos de lei e atos administrativos.",
    "Nova capela mortuária no distrito do Guará."
   ],
   "fala": null,
   "futuro": [
    "Encaminhamentos para um novo concurso público",
    "Mais capacitações e ações de saúde ocupacional",
    "Estudo de viabilidade de um plano de saúde para os servidores",
    "Modernização dos servidores de dados"
   ],
   "texto": [
    {
     "p": "A Secretaria Municipal de Administração de Guarapuava desenvolveu, ao longo de 2026, ações voltadas à modernização dos processos internos, à gestão de pessoal, à valorização dos servidores e à conservação do patrimônio público. Com atuação que envolve o suporte administrativo a todas as secretarias municipais, o trabalho contribuiu para a organização dos serviços e para o atendimento das demandas da administração municipal."
    },
    {
     "p": "Um dos principais destaques do ano foi o JOGA 2026 – Jogos dos Servidores Municipais, realizado de 26 de outubro a 14 de novembro. A iniciativa reuniu seis equipes, com programação de 21 modalidades esportivas e 1.516 inscrições. Além de incentivar a prática de atividades físicas e a integração entre os servidores, o evento também promoveu ações solidárias, que resultaram na arrecadação de mais de 7 toneladas e em 78 doações de sangue, com potencial de beneficiar aproximadamente 312 pessoas. A edição contou ainda com a participação de 17 empresas."
    },
    {
     "p": "Outra iniciativa de valorização foi o RH em Movimento, que promoveu atividades de integração, saúde e bem-estar, como aulas de pilates solo e ações alusivas ao Dia Internacional da Mulher, com atividades de desenvolvimento pessoal, inteligência emocional e atendimentos de orientação nutricional, fisioterapia e auriculoterapia."
    },
    {
     "p": "Na área de formação profissional, a Secretaria contabilizou 811 inscrições em capacitações ao longo do ano. A programação contemplou temas como liderança, comportamento, inovação, inteligência emocional, acessibilidade e inclusão, além de atividades direcionadas aos estagiários. As ações buscaram fortalecer as competências dos profissionais e contribuir para o aprimoramento do serviço público."
    },
    {
     "p": "A gestão de pessoal também concentrou parte importante do trabalho. Em 2026, foram realizados sete processos seletivos simplificados, sendo quatro para contratação temporária e três para seleção de estagiários. Ao todo, foram registradas 372 contratações temporárias nas áreas da Saúde e da Educação, 78 admissões de servidores estatutários por concurso público e 283 estagiários admitidos e ativos. A parceria com a GERAR contemplou ainda 10 jovens aprendizes. A Secretaria também constituiu uma comissão para encaminhar os procedimentos necessários à contratação de novo concurso público."
    },
    {
     "p": "A modernização administrativa avançou com a digitalização dos arquivos físicos do Departamento de Pessoal, medida que contribui para preservar os registros funcionais, organizar os documentos e facilitar o acesso às informações. Também foram revisados fluxos de tramitação, com a eliminação de etapas e despachos desnecessários, buscando reduzir retrabalhos e dar mais agilidade aos procedimentos internos."
    },
    {
     "p": "Nas áreas de compras, licitações e contratos, a Secretaria atuou na condução dos processos necessários para atender às demandas das demais estruturas municipais. Entre os avanços está a adoção do credenciamento como alternativa nos procedimentos de contratação pública. A equipe também participou da elaboração de mais de 170 projetos de lei e demais atos administrativos, oferecendo suporte às necessidades institucionais do Município."
    },
    {
     "p": "Na gestão do patrimônio público, foram realizadas ações de manutenção e conservação dos cemitérios municipais e das capelas mortuárias. Um dos resultados foi a entrega da capela mortuária do distrito do Guará, ampliando a estrutura disponível para acolher as famílias da comunidade."
    },
    {
     "p": "Para 2027, a Secretaria pretende avançar na modernização da estrutura administrativa, na recomposição do quadro de servidores e na valorização dos profissionais. Entre as prioridades estão os encaminhamentos para a realização de concurso público, a reorganização da gestão de pessoal, a ampliação das capacitações e o fortalecimento das ações de saúde ocupacional."
    },
    {
     "p": "Também estão previstos estudos de viabilidade para eventual implantação de um plano de saúde aos servidores municipais, além de melhorias na infraestrutura tecnológica, com modernização dos servidores de dados, e ações de manutenção dos cemitérios, capelas mortuárias e demais imóveis públicos."
    },
    {
     "p": "Ao avaliar o ano, a secretária de Administração, Helisoellen Pugsleiy, destaca o comprometimento das equipes e os avanços alcançados mesmo diante dos desafios. Para 2027, a expectativa é dar continuidade às melhorias, fortalecendo a organização administrativa e as condições de trabalho dos servidores, com reflexos na qualidade dos serviços oferecidos à população."
    }
   ]
  },
  {
   "id": "agricultura",
   "nome": "Agricultura",
   "orgao": "Secretaria Municipal de Agricultura (SEAGRI)",
   "cor": "yellow",
   "titulo": "Agricultura encerra 2026 com ações de apoio aos produtores e fortalecimento da produção rural",
   "linha": "Retrospectiva de 2026 reúne ações de incentivo à agricultura familiar, melhorias na infraestrutura rural, distribuição de insumos, segurança alimentar e planejamento para ampliar os serviços no campo",
   "numeros": [
    {
     "valor": "R$ 466,5 mil",
     "rotulo": "em compras diretas de 72 agricultores familiares"
    },
    {
     "valor": "3.731",
     "rotulo": "cestas de alimentos pela Feira Sustentável"
    },
    {
     "valor": "800 t",
     "rotulo": "de calcário distribuídas a produtores"
    },
    {
     "valor": "8.460 m",
     "rotulo": "de tubulação de água na comunidade de Guairacá"
    }
   ],
   "destaques": [
    "Máquina Classificadora de Ovos no Barracão da Agricultura: oito produtores de ovos caipiras, com grande parte da produção indo para a merenda escolar.",
    "Porteira Adentro: 71 demandas cadastradas e nove propriedades atendidas com cascalhamento entre agosto e outubro.",
    "Cerca de 7,5 km de estrada vicinal recuperados no distrito do Guairacá.",
    "Cinco novas hortas urbanas comunitárias em regiões de vulnerabilidade social.",
    "Duas agroindústrias conquistaram o selo SUSAF/PR, que permite vender em todo o Paraná."
   ],
   "fala": {
    "texto": "Nosso planejamento para 2027 é dar continuidade aos trabalhos que já iniciamos e ampliar as oportunidades para os produtores rurais.",
    "autor": "Celso Doliveira",
    "cargo": "secretário municipal de Agricultura"
   },
   "futuro": [
    "Pavimentação das estradas da Palmeirinha, Junqueira e Covó",
    "Conclusão das redes de água em Banhados, Guairacá, Saltinho e Chapada do Jordão",
    "Escavações da rede de Saltinho no primeiro bimestre de 2027",
    "Atender as demandas do Porteira Adentro e fortalecer a Feira Sustentável"
   ],
   "texto": [
    {
     "p": "Ao longo de 2026, a Secretaria Municipal de Agricultura (SEAGRI) desenvolveu ações voltadas ao fortalecimento da produção rural, à melhoria da infraestrutura no campo e à valorização da agricultura familiar em Guarapuava. Os trabalhos envolveram assistência técnica, apoio aos produtores, recuperação de estradas, incentivo à comercialização de alimentos e iniciativas de segurança alimentar."
    },
    {
     "p": "Um dos destaques foi o Programa Municipal de Aquisição de Alimentos (PMAA), que movimentou R$ 466,5 mil em compras diretas de alimentos de 72 agricultores familiares. A iniciativa contribuiu para a geração de renda no campo e para o abastecimento da Feira Sustentável, que realizou 62 edições e distribuiu 3.731 cestas de alimentos, entre entregas nos Centros de Referência de Assistência Social (CRAS) e doações à merenda municipal e à Assistência Social."
    },
    {
     "p": "A Feira Sustentável também promoveu o recolhimento de 15,58 toneladas de materiais recicláveis, integrando o incentivo à produção local, o atendimento social e a preservação ambiental. Na área de segurança alimentar, a Secretaria incentivou a implantação de cinco novas hortas urbanas comunitárias em regiões de vulnerabilidade social, além de ações mensais com oficinas de alimentação saudável, reciclagem e cultivo de hortas, que atenderam cerca de 60 famílias por mês no CRAS I Arlindo Antonelli."
    },
    {
     "p": "A agricultura familiar de Guarapuava ganhou um novo reforço com a inauguração da Máquina Classificadora de Ovos, instalada no Barracão da Agricultura, espaço preparado pela Secretaria Municipal de Agricultura para realizar a inspeção e a classificação de ovos caipiras produzidos por pequenos agricultores do município. A estrutura representa um avanço para os produtores rurais, ao oferecer suporte técnico para a adequação sanitária dos produtos e ampliar as possibilidades de comercialização. Atualmente, oito produtores fornecem ovos caipiras que passam pelo processo de inspeção e classificação, com grande parte da produção destinada à alimentação escolar."
    },
    {
     "h": "Apoio à produção e infraestrutura rural"
    },
    {
     "p": "Na infraestrutura rural, o Programa Porteira Adentro cadastrou 71 demandas de produtores e atendeu nove propriedades entre agosto e outubro, com serviços de cascalhamento de acessos a leiterias e estradas internas. A Secretaria também recuperou aproximadamente 7,5 quilômetros de estrada vicinal no distrito do Guairacá, com serviços de cascalhamento, patrolamento e compactação."
    },
    {
     "p": "O apoio à produção incluiu a distribuição de aproximadamente 800 toneladas de calcário e mais de 100 toneladas de matéria orgânica para produtores assistidos e hortas comunitárias. Também foram entregues tratores e implementos agrícolas, contribuindo para a mecanização e modernização da atividade rural."
    },
    {
     "p": "Cerca de 300 produtores participaram de cursos, capacitações e treinamentos técnicos. A assistência técnica realizou visitas às propriedades, orientações sobre manejo, sanidade e melhoria da produção, além de atendimentos presenciais e remotos. Foram ainda cerca de mil produtores atendidos com orientações técnicas no escritório e aproximadamente dois mil atendimentos pelo WhatsApp."
    },
    {
     "p": "Na área de inspeção sanitária, foram realizadas 141 verificações oficiais, 16 vistorias prévias e 144 análises laboratoriais de produtos agroindustriais. Dois estabelecimentos receberam novos registros no Serviço de Inspeção Municipal (SIM) e duas agroindústrias conquistaram o selo SUSAF/PR, que permite a comercialização de seus produtos em todo o Paraná."
    },
    {
     "h": "Abastecimento de água nas comunidades rurais"
    },
    {
     "p": "Outra frente importante foi o abastecimento de água por meio de parceria com a Sanepar. Na comunidade de Guairacá, foram implantados 8.460 metros de tubulações, incluindo rede de distribuição, ligações residenciais e adutora. A obra ainda depende de etapas como a construção das bases dos reservatórios, equipamentos eletromecânicos e fornecimento de hidrômetros."
    },
    {
     "p": "Em Banhados, a tubulação da rede de distribuição e a adutora já foram instaladas e enterradas. Para a conclusão do sistema, ainda são necessárias a estrutura elevada para as caixas-d’água, a instalação dos conjuntos motobomba e o fornecimento de hidrômetros."
    },
    {
     "p": "Na comunidade de Saltinho, o convênio entre Município, Sanepar e comunidade foi formalizado, e a primeira remessa de tubulações já foi entregue. O início das escavações está previsto para o primeiro bimestre de 2027, após a disponibilização de retroescavadeira municipal."
    },
    {
     "p": "A Secretaria também realizou 1.150 atendimentos presenciais na Sala da Cidadania, acompanhando 384 famílias de assentamentos rurais em demandas de regularização documental e interlocução com o INCRA."
    },
    {
     "h": "Planejamento para 2027"
    },
    {
     "p": "Para 2027, a Secretaria pretende ampliar o apoio à agricultura familiar, fortalecer o associativismo e o cooperativismo e avançar em projetos de infraestrutura e desenvolvimento rural. “Nosso planejamento para 2027 é dar continuidade aos trabalhos que já iniciamos e ampliar as oportunidades para os produtores rurais. Queremos avançar na pavimentação das estradas da Palmeirinha, Junqueira e Covó, concluir as redes de abastecimento de água nas comunidades de Banhados, Guairacá, Saltinho e Chapada do Jordão e iniciar projetos em mais duas comunidades. Também temos como prioridade atender às demandas cadastradas no Programa Porteira Adentro, fortalecer a Feira Sustentável e ampliar o acesso dos agricultores familiares aos programas de aquisição de alimentos e a novos mercados”, destaca o secretário municipal de Agricultura, Celso Doliveira."
    }
   ]
  },
  {
   "id": "assistencia-social",
   "nome": "Assistência Social",
   "orgao": "Secretaria Municipal de Assistência e Desenvolvimento Social (SEMADS)",
   "cor": "lblue",
   "titulo": "Assistência Social amplia atendimentos, fortalece a rede de proteção e qualifica serviços em Guarapuava",
   "linha": "Central do Cadastro Único, ações voltadas à população idosa, atendimento às famílias e apoio a crianças e adolescentes marcaram o trabalho da Secretaria em 2026",
   "numeros": [
    {
     "valor": "10 mil+",
     "rotulo": "atendimentos na Central do Cadastro Único em cinco meses"
    },
    {
     "valor": "R$ 9,7 mi",
     "rotulo": "por mês do Bolsa Família direto às famílias"
    },
    {
     "valor": "3.623",
     "rotulo": "famílias acompanhadas pelos CRAS"
    },
    {
     "valor": "194",
     "rotulo": "beneficiários do Bolsa Família com acesso ao emprego formal"
    }
   ],
   "destaques": [
    "Central do Cadastro Único inaugurada em maio, com média de 160 atendimentos por dia.",
    "Viaja Mais Paraná: cerca de mil idosos no Salto São Francisco e outros 165 no Parque Histórico de Carambeí.",
    "23 famílias acolhedoras cuidaram de crianças e adolescentes afastados temporariamente de suas famílias.",
    "Feira Sustentável reformulada atende 120 famílias por semana acompanhadas pelos CRAS.",
    "Cerca de R$ 6,95 milhões em parcerias com 22 organizações da sociedade civil."
   ],
   "fala": {
    "texto": "Encerramos 2026 com avanços importantes na organização e na qualificação dos serviços de assistência social.",
    "autor": "Helena Alves",
    "cargo": "secretária de Assistência e Desenvolvimento Social"
   },
   "futuro": [
    "Nova fase do Viaja Mais Paraná para a população idosa",
    "Atualização da legislação municipal do SUAS e regulamentação dos Benefícios Eventuais",
    "Mais capacitação e parcerias com as organizações da sociedade civil",
    "Agenda de conferências municipais"
   ],
   "texto": [
    {
     "p": "A Secretaria Municipal de Assistência e Desenvolvimento Social (SEMADS) desenvolveu, ao longo de 2026, ações para ampliar o acesso da população aos serviços socioassistenciais, fortalecer a rede de proteção e qualificar o atendimento às famílias em situação de vulnerabilidade. Entre os destaques estão a inauguração da Central do Cadastro Único, o fortalecimento dos atendimentos nos CRAS e CREAS e iniciativas voltadas à convivência e à inclusão social."
    },
    {
     "h": "Central do Cadastro Único supera 10 mil atendimentos"
    },
    {
     "p": "Inaugurada em maio, a Central do Cadastro Único foi criada para reunir os atendimentos em um espaço estratégico e de fácil acesso à população. Nos primeiros cinco meses de funcionamento, foram realizados mais de 10 mil atendimentos, com média de aproximadamente 160 por dia, incluindo novos cadastros, atualizações e orientações sobre programas e benefícios sociais."
    },
    {
     "p": "Atualmente, Guarapuava conta com cerca de 34 mil famílias inscritas no Cadastro Único. Desse total, aproximadamente 12 mil famílias são beneficiárias do Programa Bolsa Família, que representa uma importante estratégia de proteção social e enfrentamento à pobreza."
    },
    {
     "p": "Mensalmente, mais de R$ 9,7 milhões são transferidos diretamente às famílias beneficiárias no município. Além de contribuir para a garantia de renda e o acesso a direitos, os recursos também movimentam a economia local."
    },
    {
     "h": "CRAS e CREAS reforçam o atendimento às famílias"
    },
    {
     "p": "Durante 2026, os Centros de Referência de Assistência Social (CRAS) realizaram o atendimento e acompanhamento de 3.623 famílias por meio do Serviço de Proteção e Atendimento Integral à Família (PAIF), além de 36.006 atendimentos individualizados."
    },
    {
     "p": "Já os Centros de Referência Especializados de Assistência Social (CREAS) registraram 8.521 atendimentos e acompanhamentos pelo Serviço de Proteção e Atendimento Especializado a Famílias e Indivíduos (PAEFI), além de 13.024 atendimentos individualizados."
    },
    {
     "p": "No trabalho de abordagem social, foram realizadas aproximadamente 7.009 abordagens, principalmente junto a pessoas em situação de rua e indivíduos em outras condições de vulnerabilidade, com identificação de demandas e encaminhamentos à rede de proteção."
    },
    {
     "p": "A Secretaria também ampliou os atendimentos da equipe volante do CRAS na Colônia Vitória, facilitando o acesso da população aos serviços, programas e benefícios socioassistenciais."
    },
    {
     "h": "Convivência, inclusão e proteção social"
    },
    {
     "p": "As ações voltadas à população idosa tiveram destaque em 2026. Por meio do programa Viaja Mais Paraná, aproximadamente mil pessoas idosas de Guarapuava participaram de um passeio ao Salto São Francisco. Em uma segunda etapa, 165 idosos acompanhados pelos CRAS viajaram ao Parque Histórico de Carambeí, em seis viagens."
    },
    {
     "p": "As atividades proporcionaram oportunidades de lazer, cultura e convivência, contribuindo para o fortalecimento de vínculos e a prevenção do isolamento social."
    },
    {
     "p": "Na proteção de crianças e adolescentes, o Serviço de Família Acolhedora contou com 23 famílias que ofereceram cuidado e proteção a crianças e adolescentes afastados temporariamente de suas famílias de origem por medida de proteção. O serviço também manteve parceria com a Unicentro para ações de acompanhamento e promoção do desenvolvimento infantil."
    },
    {
     "p": "A Secretaria promoveu ainda a X Conferência Municipal dos Direitos da Criança e do Adolescente, que reuniu cerca de 300 participantes, com presença de crianças e adolescentes de diferentes territórios. Também foram capacitados aproximadamente 300 profissionais da rede de proteção, fortalecendo a atuação integrada na prevenção de violações de direitos."
    },
    {
     "h": "Parcerias fortalecem a rede socioassistencial"
    },
    {
     "p": "Ao longo do ano, a SEMADS intensificou o assessoramento técnico a 22 Organizações da Sociedade Civil (OSCs) que integram a rede socioassistencial privada. As ações envolveram orientações, acompanhamento de metas, formalização de parcerias e análise de prestações de contas."
    },
    {
     "p": "As parcerias envolveram aproximadamente R$ 6,95 milhões em recursos, considerando instrumentos custeados pelo Município e pela União, além de recursos do Fundo Municipal para a Infância e Adolescência (FIA)."
    },
    {
     "p": "Outra iniciativa foi o Programa Inclusão ao Emprego, desenvolvido em parceria com a Secretaria de Desenvolvimento Econômico, por meio da Agência do Trabalhador, e o Sistema FIEP. Em 2026, 194 pessoas beneficiárias do Bolsa Família tiveram oportunidade de acesso ao mercado formal de trabalho."
    },
    {
     "p": "A Feira Sustentável, reformulada em parceria com as Secretarias de Agricultura e Meio Ambiente, passou a priorizar famílias atendidas pelos CRAS em situação de insegurança alimentar e vulnerabilidade social. A iniciativa beneficia 120 famílias por semana, promovendo o acesso a alimentos saudáveis e o acompanhamento familiar nos territórios."
    },
    {
     "h": "Qualificação dos serviços e planejamento para 2027"
    },
    {
     "p": "Ao avaliar os resultados de 2026 e os próximos passos da política de assistência social no município, a secretária de Assistência e Desenvolvimento Social, Helena Alves, destaca a importância de fortalecer os serviços, ampliar as parcerias e garantir a continuidade das ações voltadas às famílias e à população idosa. “Encerramos 2026 com avanços importantes na organização e na qualificação dos serviços de assistência social. Para 2027, queremos dar continuidade a esse trabalho, com uma nova fase do programa Viaja Mais Paraná, voltada à população idosa, e avançar na atualização da legislação municipal do SUAS e na regulamentação dos Benefícios Eventuais. Também vamos fortalecer e ampliar o trabalho com as organizações da sociedade civil, investindo na capacitação e no aprimoramento das parcerias. Temos ainda uma agenda importante de conferências municipais, que vai ampliar os espaços de diálogo e participação. Nosso compromisso é seguir qualificando os serviços, fortalecendo os vínculos familiares e comunitários e garantindo que as políticas de assistência social cheguem cada vez mais perto das pessoas e das famílias que precisam.”"
    }
   ]
  },
  {
   "id": "cultura",
   "nome": "Cultura",
   "orgao": "Secretaria Municipal de Cultura",
   "cor": "orange",
   "titulo": "Cultura movimenta Guarapuava com arte, formação e valorização da identidade local em 2026",
   "linha": "Com 200 eventos no Teatro Municipal, 500 participantes nas oficinas culturais e mais de R$ 750 mil destinados a projetos artísticos, ano foi marcado pela ampliação do acesso à cultura e pelo incentivo à produção local",
   "numeros": [
    {
     "valor": "200",
     "rotulo": "eventos no Teatro Municipal Marina Karam Primak"
    },
    {
     "valor": "260 mil",
     "rotulo": "visitas ao Teatro Municipal"
    },
    {
     "valor": "R$ 750 mil+",
     "rotulo": "para 52 projetos pela PNAB"
    },
    {
     "valor": "500",
     "rotulo": "pessoas nas oficinas culturais, 400 delas crianças"
    }
   ],
   "destaques": [
    "Guarapuava entrou na rede de Museus Satélites do Paraná: 1.938 visitantes entre julho e novembro.",
    "Coral, Banda e Orquestra somaram 74 apresentações para mais de 25 mil pessoas.",
    "R$ 125 mil do Programa Paraná Mais Cidades – Mais Música; R$ 50 mil já chegaram em kits de instrumentos.",
    "Biblioteca Municipal Padre Ruiz de Montoya completou 70 anos, com 3.461 atendimentos.",
    "O 10º Encontro Estadual de Museus reuniu 150 participantes em novembro."
   ],
   "fala": {
    "texto": "Encerramos 2026 com gratidão e o sentimento de que avançamos muito na construção de uma cultura cada vez mais presente na vida dos guarapuavanos.",
    "autor": "Rossana Campello Manfredini",
    "cargo": "secretária municipal de Cultura"
   },
   "futuro": [
    "Novo ciclo da PNAB e da Cultura Viva",
    "Mais aulas da Fanfarra e novas exposições no Museu Satélite",
    "Atividades culturais nos bairros e distritos",
    "Revitalização dos espaços culturais e Selo Parceiros da Cultura"
   ],
   "texto": [
    {
     "p": "A cultura esteve presente em diferentes espaços e comunidades de Guarapuava ao longo de 2026. Com ações voltadas à formação artística, ao incentivo aos produtores locais e à valorização do patrimônio histórico, a Secretaria Municipal de Cultura trabalhou para ampliar as oportunidades de acesso à arte e aproximar a população das atividades culturais. O ano também foi marcado por novas parcerias, investimentos e iniciativas que deram visibilidade à produção cultural do município."
    },
    {
     "p": "Os equipamentos culturais tiveram participação importante nesse movimento. O Teatro Municipal Marina Karam Primak recebeu 200 eventos e cerca de 260 mil visitas durante o ano. A exposição itinerante Do Contato ao Confronto, de Joaquim José de Miranda, contabilizou 4 mil visitantes, enquanto o Centro de Artes recebeu mais de 2.600 pessoas. Já o Museu Satélite, entre julho e novembro, registrou 1.938 visitantes, sendo 1.558 na mostra do Museu da Imagem e do Som do Paraná (MIS-PR) e 380 na exposição do Museu Paranaense (MUPA). A Biblioteca Municipal Padre Ruiz de Montoya contabilizou 3.461 atendimentos e celebrou seus 70 anos de história."
    },
    {
     "p": "Na formação artística, 500 pessoas participaram das oficinas culturais, entre elas cerca de 400 crianças. A programação reuniu atividades de música, artes visuais, artesanato, leitura, xadrez, capoeira, fanfarra, corte de cabelo e penteados. As aulas e iniciativas foram distribuídas entre diferentes espaços, como a Casa da Cultura, a Casa da Leitura, no distrito da Palmeirinha, a Banda Jovem Maestro Leonel Rossetin, no Alto da XV, e o Centro de Artes e Esportes Unificados (CEU das Artes), no Jardim das Américas. Na Biblioteca Municipal, também foram realizadas oficinas de leitura e leitura teatral, três oficinas durante a Semana da Consciência Negra e 17 contações de histórias."
    },
    {
     "p": "A música também teve presença expressiva na programação cultural. Ao longo do ano, o Coral realizou 30 apresentações, com público de 12.970 pessoas. A Banda contabilizou 27 apresentações e alcançou 9.400 pessoas, enquanto a Orquestra realizou 17 apresentações, reunindo 3.315 espectadores. Em 2026, também começou a Fanfarra do CEU de Talentos, e Guarapuava conquistou R$ 125 mil por meio do Programa Paraná Mais Cidades – Mais Música. Desse valor, R$ 50 mil já foram recebidos em kits de instrumentos, enquanto outros R$ 75 mil seguem em andamento. A Secretaria ainda promoveu a II Mostra de Artes das Oficinas, reunindo o trabalho desenvolvido nos projetos culturais."
    },
    {
     "p": "A participação da sociedade na construção das políticas culturais também avançou em 2026. A IV Conferência Municipal de Cultura e Preservação do Patrimônio Histórico de Guarapuava reuniu 180 participantes e contribuiu para ampliar o espaço de diálogo sobre as políticas públicas do setor. A Lei Municipal nº 4.152/2026 aumentou para 28 o número de cadeiras do Conselho Municipal de Cultura, sendo 14 destinadas ao Poder Público e 14 à sociedade civil. A nova composição também incluiu segmentos como pessoas com deficiência, instituições de ensino superior, associações de engenheiros e arquitetos e veículos de comunicação."
    },
    {
     "p": "O incentivo aos artistas, coletivos e produtores culturais foi outro destaque do ano. Por meio da Política Nacional Aldir Blanc (PNAB), mais de R$ 750 mil foram destinados a 52 projetos de pessoas físicas e jurídicas. Os editais contemplaram diferentes áreas, como artes cênicas, música, artes visuais, literatura, audiovisual, cultura digital, cultura popular, patrimônio, hip hop e artesanato. As iniciativas também incluíram ações da Cultura Viva, com dez contemplados na modalidade de premiação e três pontos de cultura reconhecidos, fortalecendo a diversidade das manifestações culturais locais."
    },
    {
     "p": "Na área do patrimônio, Guarapuava passou a integrar a rede de Museus Satélites do Paraná, em parceria com o Governo do Estado. A iniciativa permitiu que exposições de instituições estaduais chegassem ao município, aproximando a população de acervos que antes estavam concentrados na capital. Entre as mostras recebidas estiveram Objetos da Memória: Tecnologias do Olhar e do Ouvir, com peças do MIS-PR, e uma exposição do MUPA, que também apresentou elementos ligados à ancestralidade indígena e ao legado de Vladimir Kozák. O Museu Visconde de Guarapuava manteve a visitação de escolas, moradores e turistas. Em novembro, o município também sediou o 10º Encontro Estadual de Museus, com 150 participantes."
    },
    {
     "p": "A manutenção dos espaços públicos, por outro lado, trouxe desafios ao longo do ano. A Secretaria enfrentou situações de depredação e danos estruturais, especialmente no CEU das Artes, no Jardim das Américas. A necessidade de reformas e melhorias aponta para a importância de parcerias e da captação de recursos para recuperar os equipamentos e ampliar as condições de atendimento à população. Para a secretária municipal de Cultura, Rossana Campello Manfredini, os resultados alcançados refletem o trabalho conjunto de diferentes profissionais e da comunidade."
    },
    {
     "p": "“Encerramos 2026 com gratidão e o sentimento de que avançamos muito na construção de uma cultura cada vez mais presente na vida dos guarapuavanos. Foi um ano de importantes conquistas: fortalecemos as oficinas e os grupos artísticos, incentivamos os talentos locais, destinamos mais de R$ 750 mil a 52 projetos culturais, implantamos o Museu Satélite, recebemos novos instrumentos musicais e sediamos o 10º Encontro Estadual de Museus”, destacou a secretária. Ela também agradeceu aos servidores, professores, oficineiros, artistas, parceiros e à comunidade pelo envolvimento nas iniciativas da pasta."
    },
    {
     "p": "Para 2027, a Secretaria pretende dar continuidade ao próximo ciclo da PNAB e da Cultura Viva, ampliar as aulas da Fanfarra e manter as atividades do Museu Satélite, com novas exposições em parceria com instituições estaduais. Também estão previstas ações culturais em eventos do município, como Viva Dança, Páscoa, Dia do Trabalhador, Festa da Cevada e Natal. A pasta ainda pretende contratar profissionais para as oficinas e grupos artísticos, buscar recursos para revitalizar os espaços culturais e levar atividades aos bairros e distritos, além de mobilizar parceiros por meio do Selo Parceiros da Cultura. “Em 2027, seguiremos empenhados em ampliar o acesso à cultura, chegar aos bairros e distritos e fortalecer ainda mais a identidade cultural de Guarapuava. Porque cultura é direito, é pertencimento e é transformação!”, concluiu."
    }
   ]
  },
  {
   "id": "defesa-social",
   "nome": "Defesa Social e Mobilidade",
   "orgao": "Secretaria Municipal de Defesa Social e Mobilidade (SMDSM)",
   "cor": "indigo",
   "titulo": "Defesa Social amplia ações de segurança, conscientização e proteção em Guarapuava durante 2026",
   "linha": "Atuação envolveu fiscalização, melhorias na sinalização viária, campanhas educativas e atendimento a famílias atingidas por eventos climáticos",
   "numeros": [
    {
     "valor": "1.055",
     "rotulo": "atendimentos e ações operacionais de trânsito"
    },
    {
     "valor": "390+",
     "rotulo": "ordens de serviço de sinalização viária"
    },
    {
     "valor": "780",
     "rotulo": "atendimentos da Defesa Civil"
    },
    {
     "valor": "52",
     "rotulo": "famílias acolhidas após eventos climáticos"
    }
   ],
   "destaques": [
    "52 operações integradas com Polícia Militar, Polícia Civil e Polícia Rodoviária Federal.",
    "Pintura de faixas e placas novas em diferentes pontos da cidade.",
    "Maio Amarelo, Trânsito nas Escolas e o projeto Caminhos Seguros, para o transporte escolar.",
    "Defesa Civil com 90 inspeções técnicas e entrega de lonas e telhas após granizo e vendavais."
   ],
   "fala": {
    "texto": "A Secretaria pretende dar continuidade às ações de fiscalização e educação para o trânsito, ampliar as iniciativas de conscientização junto à comunidade e avançar nos projetos de melhoria da sinalização e da mobilidade urbana.",
    "autor": "Péricles de Matos",
    "cargo": "secretário de Defesa Social e Mobilidade"
   },
   "futuro": [
    "Mais fiscalização e educação para o trânsito",
    "Projetos de sinalização e mobilidade urbana",
    "Defesa Civil preventiva, com equipes capacitadas e monitoramento"
   ],
   "texto": [
    {
     "p": "Durante o ano de 2026, a Secretaria Municipal de Defesa Social e Mobilidade (SMDSM) desenvolveu uma série de ações voltadas à segurança, à organização do trânsito e à proteção da população de Guarapuava. O trabalho envolveu fiscalização, atendimento a ocorrências, operações integradas com forças de segurança, educação para o trânsito, melhorias na sinalização viária e atuação da Defesa Civil em situações de emergência."
    },
    {
     "p": "Na área de fiscalização e operação de trânsito, foram registrados 1.055 atendimentos e ações operacionais, entre ocorrências de sinistros, denúncias, solicitações de apoio, ordens de serviço e demandas da ouvidoria. Também foram realizadas 52 operações e ações de apoio em conjunto com a Polícia Militar, Polícia Civil, Polícia Rodoviária Federal e outras instituições, envolvendo fiscalização, operações integradas e suporte a atividades de segurança pública."
    },
    {
     "p": "A engenharia de tráfego também teve papel importante ao longo do ano, com a execução de serviços de implantação, manutenção, revitalização e adequação da sinalização viária. Entre janeiro e novembro, foram atendidas mais de 390 ordens de serviço, que contemplaram a pintura e revitalização de faixas e outros elementos de sinalização horizontal, além da instalação e substituição de placas de sinalização vertical. As intervenções contribuíram para melhorar a organização do trânsito e a segurança de motoristas e pedestres em diferentes pontos do município."
    },
    {
     "p": "As ações de educação para o trânsito foram realizadas em escolas, empresas, espaços públicos e por meio de campanhas digitais. Ao longo do ano, foram promovidas atividades educativas, blitzes de conscientização e campanhas voltadas à prevenção de sinistros, abordando temas como segurança de motociclistas, uso do celular ao volante, direção sob efeito de álcool, acessibilidade e respeito às normas de trânsito."
    },
    {
     "p": "Entre as iniciativas, estiveram as ações do Maio Amarelo, atividades do projeto Trânsito nas Escolas, orientações durante o período de volta às aulas e o projeto Caminhos Seguros, voltado à prevenção e à segurança no transporte escolar. A Secretaria também desenvolveu ações em parceria com instituições e entidades, ampliando o alcance das orientações à comunidade."
    },
    {
     "p": "A Defesa Civil municipal também teve atuação importante durante o ano, com atendimento a ocorrências e acompanhamento de situações de risco. Foram registrados 780 atendimentos, incluindo 90 inspeções técnicas. Durante eventos climáticos, especialmente episódios de granizo e vendavais, equipes prestaram assistência a famílias que tiveram suas residências danificadas, com atendimento emergencial, distribuição de lonas e telhas e encaminhamentos necessários."
    },
    {
     "p": "Ao todo, 52 famílias receberam atendimento e acolhimento após situações de emergência, com auxílio humanitário imediato para minimizar os danos e garantir proteção diante das condições enfrentadas. O trabalho também envolveu monitoramento de áreas de risco, orientações à população, atualização de planos de contingência e aprimoramento dos procedimentos de resposta a emergências."
    },
    {
     "p": "Para 2027, o secretário de Defesa Social e Mobilidade, Péricles de Matos, destaca que a pasta pretende dar continuidade às ações já desenvolvidas e avançar em novas iniciativas voltadas à segurança da população. “A Secretaria pretende dar continuidade às ações de fiscalização e educação para o trânsito, ampliar as iniciativas de conscientização junto à comunidade e avançar nos projetos de melhoria da sinalização e da mobilidade urbana. Entre as prioridades também estão o fortalecimento do trabalho preventivo da Defesa Civil, a capacitação das equipes e o aprimoramento das estratégias de monitoramento e atendimento a situações de emergência, buscando ampliar a segurança e a proteção da população”, afirma."
    }
   ]
  },
  {
   "id": "educacao",
   "nome": "Educação",
   "orgao": "Secretaria Municipal de Educação",
   "cor": "blue",
   "titulo": "Rede municipal fortalece acompanhamento pedagógico, amplia projetos e investe na estrutura das escolas em 2026",
   "linha": "Tutoria Pedagógica, iniciativas de cidadania e empreendedorismo, melhorias nas unidades e equipamentos tecnológicos marcaram o trabalho da Educação ao longo do ano",
   "numeros": [
    {
     "valor": "2.564",
     "rotulo": "alunos do 5º ano no Justiça e Cidadania, em 44 escolas"
    },
    {
     "valor": "1.678",
     "rotulo": "formandos do PROERD em 2026"
    },
    {
     "valor": "162",
     "rotulo": "salas de aula climatizadas em 24 unidades"
    },
    {
     "valor": "R$ 428 mil",
     "rotulo": "em adequações elétricas nas unidades"
    }
   ],
   "destaques": [
    "Tutoria Pedagógica com visitas quinzenais às escolas e CMEIs.",
    "Jovens Empreendedores – Primeiros Passos (JEPP), com o Sebrae, em todas as escolas municipais, do 1º ao 5º ano.",
    "Kits de robótica, tablets, monitores e lousas digitais de 86 polegadas nas salas.",
    "A Escola Sofia Horst ganhou três salas novas; a Lídia Cury, cozinha reformada e laboratório de informática."
   ],
   "fala": null,
   "futuro": [
    "Novos CMEIs no distrito do Guará e nos bairros Vila Feroz II, João Paulo II, Nova Cidade e Jardim das Américas",
    "Cinco quadras poliesportivas cobertas em escolas municipais",
    "Mais conforto térmico nas salas de aula"
   ],
   "texto": [
    {
     "p": "A Rede Municipal de Ensino de Guarapuava avançou em diferentes frentes ao longo de 2026, com ações voltadas à aprendizagem dos estudantes, à formação das equipes escolares e à melhoria da estrutura das escolas e Centros Municipais de Educação Infantil (CMEIs)."
    },
    {
     "p": "Entre as iniciativas está a consolidação da Tutoria Pedagógica, implantada em 2025, que aproximou a Secretaria Municipal de Educação da realidade vivenciada nas unidades. O trabalho é realizado por meio de visitas quinzenais, acompanhamento dos indicadores educacionais, orientação às equipes gestoras e apoio ao planejamento dos professores."
    },
    {
     "p": "A proposta busca identificar as necessidades de cada escola e CMEI, acompanhar o desenvolvimento da aprendizagem e contribuir para a construção de estratégias de intervenção. A tutoria também fortalece a formação continuada em serviço e a articulação entre o Departamento Pedagógico e as unidades."
    },
    {
     "p": "Com a presença frequente das tutoras, a iniciativa passou a ser reconhecida pelas equipes como uma estratégia de apoio e parceria, contribuindo para o acompanhamento das ações pedagógicas e para a evolução dos indicadores educacionais na maioria das unidades."
    },
    {
     "h": "Projetos aproximam estudantes da cidadania e do empreendedorismo"
    },
    {
     "p": "A Educação também desenvolveu projetos que ampliam o aprendizado para além dos conteúdos em sala de aula. O programa Justiça e Cidadania levou noções de direitos, deveres e funcionamento do Poder Judiciário a 44 escolas municipais. A iniciativa atendeu 97 turmas de 5º ano, envolvendo 2.564 estudantes."
    },
    {
     "p": "Já o projeto Jovens Empreendedores – Primeiros Passos (JEPP), realizado em parceria com o Sebrae, envolveu todas as escolas municipais, com turmas do 1º ao 5º ano. A proposta estimula a criatividade, a autonomia, a educação financeira, a sustentabilidade e o desenvolvimento de habilidades empreendedoras desde a infância."
    },
    {
     "p": "Outro destaque foi o Programa Educacional de Resistência às Drogas e à Violência (PROERD), desenvolvido pela Polícia Militar com estudantes do 5º ano. A iniciativa orienta crianças e adolescentes a fazer escolhas seguras e responsáveis, incentivando a prevenção ao uso de drogas, à violência e a outros comportamentos de risco."
    },
    {
     "p": "Em maio, foram formados 342 alunos; em setembro, outros 651 estudantes participaram das formaturas. Em dezembro, outros 685 alunos de escolas particulares participaram das formaturas."
    },
    {
     "h": "Tecnologia amplia recursos para o aprendizado"
    },
    {
     "p": "A rede municipal também recebeu equipamentos tecnológicos para apoiar o trabalho pedagógico e tornar as atividades em sala de aula mais dinâmicas. Entre os recursos disponibilizados estão kits de robótica, tablets, monitores e lousas digitais de 86 polegadas, que contribuem para o desenvolvimento de atividades interativas, a criatividade e a participação dos estudantes."
    },
    {
     "p": "A incorporação desses equipamentos fortalece o uso da tecnologia como ferramenta de aprendizagem, aproximando os conteúdos escolares de novas experiências e possibilidades de ensino."
    },
    {
     "h": "Melhorias ampliam e qualificam os espaços escolares"
    },
    {
     "p": "Na infraestrutura, diferentes unidades receberam obras de ampliação, reforma e adequação para melhorar as condições de atendimento aos estudantes e às equipes escolares."
    },
    {
     "p": "Entre as entregas de 2026 estão a ampliação da Escola Municipal Sofia Horst, com três novas salas de aula, concluída em abril, e as melhorias na Escola Municipal Lídia Cury, que recebeu intervenções na cozinha e despensa, além de um novo laboratório de informática."
    },
    {
     "p": "Também foram realizadas obras de manutenção e melhorias em escolas e CMEIs, incluindo adequações em cozinhas, banheiros, coberturas, salas de aula, muros, portas, pisos e instalações elétricas e hidráulicas."
    },
    {
     "p": "A rede conta ainda com 162 salas de aula climatizadas em 24 unidades escolares. As demais unidades contam com ventiladores nas salas, enquanto a rede avança no planejamento para ampliar as condições de conforto térmico."
    },
    {
     "p": "Na infraestrutura elétrica, foram investidos R$ 428 mil em padrões de energia, quadros de distribuição e condutores, contribuindo para a adequação do fornecimento e da distribuição de energia nas unidades."
    },
    {
     "h": "Novas unidades e quadras estão no planejamento"
    },
    {
     "p": "A Secretaria Municipal de Educação também trabalha para ampliar a estrutura da rede. Entre os projetos estão novas unidades de educação infantil nos distritos do Guará e nos bairros Vila Feroz II, João Paulo II, Nova Cidade e Jardim das Américas, em diferentes etapas administrativas, como contratação, licitação e elaboração de projetos."
    },
    {
     "p": "O planejamento inclui ainda a construção de cinco quadras poliesportivas cobertas em escolas municipais, com projetos previstos para captação de recursos e abertura dos processos licitatórios."
    },
    {
     "p": "As iniciativas integram o conjunto de ações voltadas à ampliação dos espaços de atendimento, ao fortalecimento das atividades pedagógicas e à melhoria das condições oferecidas aos estudantes da rede municipal."
    }
   ]
  },
  {
   "id": "esporte",
   "nome": "Esporte e Recreação",
   "orgao": "Secretaria Municipal de Esportes e Recreação",
   "cor": "dgreen",
   "titulo": "Esporte de Guarapuava alcança milhares de pessoas e fortalece políticas públicas em 2026",
   "linha": "Mais de 20 mil crianças e adolescentes participaram das escolinhas gratuitas, enquanto o município sediou grandes competições estaduais e avançou no planejamento de investimentos para o setor",
   "numeros": [
    {
     "valor": "20 mil+",
     "rotulo": "crianças e adolescentes nas escolinhas gratuitas"
    },
    {
     "valor": "8 mil+",
     "rotulo": "estudantes no JESP, de 63 instituições"
    },
    {
     "valor": "6 mil+",
     "rotulo": "atletas na fase final dos Jogos Escolares do Paraná"
    },
    {
     "valor": "R$ 3 mi+",
     "rotulo": "em recursos acessíveis com o Selo Plus"
    }
   ],
   "destaques": [
    "Guarapuava também sediou a fase estadual dos Jogos Universitários, com mais de 3 mil participantes.",
    "JESP em 55 modalidades.",
    "Ginástica nos bairros, praças e parques para adultos e pessoas da melhor idade.",
    "Avanço na criação do Fundo Municipal do Esporte e construção do Plano Decenal do Esporte.",
    "Transporte para competições oficiais e repasses pelo Projeto Pró-Esporte."
   ],
   "fala": {
    "texto": "Foi um ano de grandes desafios, mas também de conquistas importantes. Reunimos milhares de pessoas em nossas atividades, recebemos grandes competições e avançamos no planejamento do esporte para os próximos anos.",
    "autor": "José Valdir Kukelcik",
    "cargo": "secretário municipal de Esportes e Recreação"
   },
   "futuro": [
    "Implementar as diretrizes do Plano Decenal do Esporte",
    "Investimentos em infraestrutura, como a possível reforma de cinco campos de grama sintética",
    "Continuidade das escolinhas e da recreação nos bairros"
   ],
   "texto": [
    {
     "p": "O esporte esteve presente em diferentes regiões de Guarapuava ao longo de 2026, com atividades de iniciação esportiva, recreação, competições e ações voltadas à qualidade de vida da população. Durante o ano, a Secretaria Municipal de Esportes e Recreação promoveu iniciativas que envolveram crianças, adolescentes, adultos, pessoas da melhor idade, atletas e entidades esportivas, além de receber grandes eventos do calendário estadual."
    },
    {
     "p": "Entre os destaques está o atendimento a mais de 20 mil crianças e adolescentes por meio das escolinhas gratuitas de iniciação esportiva. As atividades oferecem oportunidades de aprendizado e desenvolvimento em diferentes modalidades, incentivando a prática esportiva desde a infância."
    },
    {
     "p": "A programação também contemplou a população adulta e a melhor idade. Por meio do Departamento de Recreação, foram realizadas atividades de ginástica nos bairros, praças e parques, estimulando a prática de exercícios físicos, a convivência e a ocupação dos espaços públicos pelas famílias."
    },
    {
     "h": "Grandes competições movimentaram o município"
    },
    {
     "p": "Em 2026, Guarapuava também recebeu importantes eventos esportivos estaduais. O município sediou a fase final dos Jogos Escolares do Paraná, com mais de 6 mil atletas, e a fase estadual dos Jogos Universitários, que reuniu mais de 3 mil participantes. As competições movimentaram a cidade e receberam delegações de diferentes regiões."
    },
    {
     "p": "Outro destaque foi a realização dos Jogos Estudantis da Semana de Guarapuava (JESP), que reuniu mais de 8 mil estudantes, de 63 instituições de ensino, em 55 modalidades. A iniciativa proporcionou aos jovens experiências de integração, convivência e participação esportiva."
    },
    {
     "p": "Além de sediar essas competições, a Secretaria participou e ofereceu suporte às diferentes fases dos jogos oficiais do Estado, contribuindo para a participação dos atletas e das entidades que representam o município."
    },
    {
     "h": "Apoio aos atletas e fortalecimento do esporte"
    },
    {
     "p": "O incentivo ao esporte também ocorreu por meio do apoio às entidades esportivas e aos atletas guarapuavanos. A Secretaria disponibilizou transporte para a participação em competições oficiais de diferentes níveis e realizou repasses financeiros por meio do Projeto Pró-Esporte, fortalecendo o trabalho desenvolvido pelas instituições que atuam na formação e no desenvolvimento esportivo."
    },
    {
     "p": "Outro avanço importante foi a estruturação de políticas públicas para o setor. Em 2026, o município avançou na criação do Fundo Municipal do Esporte e conquistou o Selo Plus, habilitando Guarapuava a acessar mais de R$ 3 milhões em recursos destinados a investimentos e melhorias na infraestrutura esportiva. Entre as possibilidades previstas está a reforma de cinco campos de grama sintética."
    },
    {
     "p": "A Secretaria também construiu o Plano Decenal do Esporte, instrumento que estabelece diretrizes para o desenvolvimento das políticas esportivas municipais pelos próximos dez anos. A proposta é organizar as ações e orientar os investimentos, garantindo continuidade ao trabalho desenvolvido no setor."
    },
    {
     "p": "Para o secretário municipal de Esportes e Recreação, José Valdir Kukelcik, os resultados de 2026 refletem o compromisso de ampliar o acesso da população às atividades esportivas e fortalecer o esporte como política pública. “Foi um ano de grandes desafios, mas também de conquistas importantes. Reunimos milhares de pessoas em nossas atividades, recebemos grandes competições e avançamos no planejamento do esporte para os próximos anos. Nosso compromisso é fazer com que o esporte esteja presente em todas as regiões do município, oferecendo oportunidades desde a criança que está começando até o atleta que representa Guarapuava em outras competições”, destaca."
    },
    {
     "h": "Continuidade e novos investimentos em 2027"
    },
    {
     "p": "Para o próximo ano, a Secretaria pretende dar continuidade aos projetos de iniciação esportiva e recreação, ampliar as oportunidades de participação da população e fortalecer o apoio aos atletas e às entidades. Também estão entre as prioridades o avanço dos investimentos em infraestrutura e a implementação das diretrizes previstas no Plano Decenal do Esporte."
    },
    {
     "p": "O secretário também agradeceu aos servidores, professores, técnicos, dirigentes, atletas, entidades e famílias que participaram das atividades ao longo do ano. “O esporte não é apenas competição. É educação, saúde, inclusão, cidadania e transformação social. Cada aula, evento e atividade recreativa é resultado do trabalho de muitas pessoas. Seguiremos trabalhando para que Guarapuava tenha cada vez mais oportunidades esportivas para toda a população”, conclui."
    }
   ]
  },
  {
   "id": "habitacao",
   "nome": "Habitação",
   "orgao": "Secretaria Municipal de Habitação",
   "cor": "brown",
   "titulo": "Habitação entrega 99 moradias, avança na regularização fundiária e prepara novas unidades em Guarapuava",
   "linha": "Entrega de moradias, regularização de imóveis e novas medidas para ampliar o acesso à casa própria marcaram o trabalho da Secretaria ao longo do ano",
   "numeros": [
    {
     "valor": "99",
     "rotulo": "moradias entregues pelo Minha Casa, Minha Vida – Faixa 1"
    },
    {
     "valor": "26",
     "rotulo": "famílias com título de propriedade no Núcleo Santa Terezinha"
    },
    {
     "valor": "833",
     "rotulo": "alvarás de construção emitidos"
    },
    {
     "valor": "92",
     "rotulo": "alunos em cursos profissionalizantes nos núcleos"
    }
   ],
   "destaques": [
    "Construtora selecionada para mais 300 unidades habitacionais.",
    "Novas leis facilitam a regularização: cerca de mil famílias poderão ter o imóvel no próprio nome.",
    "Regularização do Núcleo Paz e Bem contratada, para mais de 500 famílias.",
    "Aluguel Social Emergencial para 20 beneficiários.",
    "703 projetos técnicos analisados e 478 habite-se emitidos."
   ],
   "fala": {
    "texto": "Nosso objetivo é dar continuidade aos avanços na política habitacional, ampliar o acesso à moradia própria e garantir mais segurança jurídica às famílias.",
    "autor": "Gustavo Pedrosa",
    "cargo": "secretário municipal de Habitação"
   },
   "futuro": [
    "Início das obras das 300 novas moradias",
    "Regularização do Núcleo Paz e Bem a partir de janeiro",
    "Titulação de imóveis para mais de mil famílias",
    "Estudo do Casa Fácil Paraná, com até 2.700 unidades subsidiadas (em viabilidade)"
   ],
   "texto": [
    {
     "p": "A Secretaria Municipal de Habitação de Guarapuava encerra 2026 com avanços na política habitacional, na regularização fundiária e no ordenamento urbano. Ao longo do ano, as ações contemplaram famílias que conquistaram a casa própria, moradores que aguardavam a documentação de seus imóveis e pessoas em situação de vulnerabilidade social, além de medidas para organizar o crescimento da cidade."
    },
    {
     "p": "Um dos principais resultados foi a entrega de 99 unidades habitacionais do Programa Minha Casa, Minha Vida – Faixa 1, em janeiro. As moradias garantiram acesso à habitação definitiva para famílias de baixa renda. O Município também avançou na articulação para a construção de outras 300 unidades habitacionais, com empresa construtora selecionada e previsão de formalização contratual no encerramento de 2026."
    },
    {
     "p": "Na regularização fundiária, 26 famílias do Núcleo Santa Terezinha, no distrito da Palmeirinha, receberam os títulos de propriedade de seus imóveis, concluindo o processo de REURB da área. Também foi contratada a regularização do Núcleo Paz e Bem, que deverá beneficiar mais de 500 famílias, com início dos trabalhos previsto para janeiro de 2027."
    },
    {
     "p": "A modernização da legislação municipal foi outro destaque. A aprovação da Lei Municipal nº 4.155/2026, do Projeto de Lei nº 127/2026 e da Lei Complementar nº 265/2026 estabeleceu novos mecanismos para facilitar a regularização fundiária e de edificações consolidadas, reduzir a informalidade e ampliar a segurança jurídica dos moradores. Atualmente, diversas famílias possuem documentos que garantem o direito de uso do terreno para moradia, mas o imóvel continua registrado em nome da Prefeitura. Na prática, isso significa que, mesmo morando no local há muitos anos e tendo recebido o terreno por meio de programas habitacionais, essas pessoas ainda não possuem a propriedade definitiva. Com o projeto, cerca de mil famílias poderão ter a titularidade do imóvel transferida para o próprio nome."
    },
    {
     "h": "Proteção social e qualificação profissional"
    },
    {
     "p": "O atendimento às famílias em situação de vulnerabilidade também esteve entre as prioridades. Por meio do Programa Aluguel Social Emergencial, 20 beneficiários receberam apoio para garantir abrigo seguro enquanto aguardam uma solução habitacional definitiva ou o reassentamento."
    },
    {
     "p": "Nos núcleos Moscou e Residencial 2000, foram ofertadas sete turmas de cursos profissionalizantes, que capacitaram 92 alunos. As atividades fazem parte do Trabalho Técnico Social e buscam ampliar as oportunidades de geração de renda, qualificação e autonomia das famílias."
    },
    {
     "h": "Planejamento urbano e desenvolvimento"
    },
    {
     "p": "Além das ações habitacionais e sociais, a Secretaria atuou no planejamento e no controle do crescimento urbano. Em 2026, foram analisados 703 projetos técnicos, emitidos 833 Alvarás de Construção e 478 documentos de Conclusão de Obra (Habite-se). Também foram analisados e emitidos 76 Termos de Ajustamento de Conduta (TACs), que possibilitam a adequação de edificações às normas urbanísticas."
    },
    {
     "p": "O trabalho contribui para que o desenvolvimento da cidade ocorra de forma planejada, segura e regular, oferecendo orientação técnica aos moradores, profissionais e empreendedores da construção civil."
    },
    {
     "h": "Perspectivas para 2027"
    },
    {
     "p": "Para o próximo ano, a Secretaria prevê o início das obras das 300 novas unidades habitacionais, o avanço da regularização fundiária no Núcleo Paz e Bem e a ampliação dos processos de titulação de imóveis. A aplicação dos novos instrumentos legais também deverá contribuir para a regularização de áreas públicas históricas, com perspectiva de beneficiar mais de mil famílias."
    },
    {
     "p": "“Nosso objetivo é dar continuidade aos avanços na política habitacional, ampliar o acesso à moradia própria e garantir mais segurança jurídica às famílias. Em 2027, queremos avançar na construção das novas unidades, acelerar os processos de regularização fundiária e oferecer condições para que mais moradores tenham seus imóveis regularizados. Também vamos trabalhar para que o crescimento de Guarapuava aconteça de forma planejada, com responsabilidade e oportunidades para a população”, destaca o secretário municipal de Habitação, Gustavo Pedrosa."
    },
    {
     "p": "Entre as iniciativas em estudo está a articulação com o programa Casa Fácil Paraná, na modalidade voltada à carteira privada, que prevê a possibilidade de até 2.700 unidades habitacionais subsidiadas. A proposta ainda está em fase de viabilidade e integra o planejamento para ampliar a oferta de moradias e promover novos bairros com infraestrutura adequada."
    }
   ]
  },
  {
   "id": "inovacao",
   "nome": "Inovação",
   "orgao": "Secretaria Municipal de Ciência, Tecnologia e Inovação",
   "cor": "lblue",
   "titulo": "Tecnologia e inclusão digital marcam ações da Secretaria de Inovação em 2026",
   "linha": "Projetos atenderam estudantes, professores e idosos, enquanto iniciativas de empreendedorismo, inclusão digital e parcerias institucionais contribuíram para aproximar a tecnologia da população",
   "numeros": [
    {
     "valor": "1º lugar",
     "rotulo": "no Prêmio Gestor Público Paraná, em Tecnologia e Inovação"
    },
    {
     "valor": "266",
     "rotulo": "inscrições no 1º Prêmio Lobo-guará"
    },
    {
     "valor": "600+",
     "rotulo": "atendimentos no Coworking Municipal"
    },
    {
     "valor": "170",
     "rotulo": "alunos capacitados no Inova 3D"
    }
   ],
   "destaques": [
    "Coworking Municipal inaugurado em 18 de junho: 307 reservas de estações de trabalho e 40 agendas de uso dos espaços.",
    "1º lugar no Prêmio Nacional Sebrae Prefeitura Empreendedora, na categoria Empreendedorismo na Escola.",
    "Guarabot: 30 encontros de robótica com 40 alunos.",
    "60+ Conectando Gerações: 60 idosos aprenderam a usar o smartphone com segurança e a evitar golpes.",
    "Rotas da Exploração e Geração Inovadora levaram ciência e empreendedorismo a cerca de 950 estudantes."
   ],
   "fala": null,
   "futuro": [
    "Mais robótica, programação, impressão 3D e realidade virtual nas escolas",
    "Cursos de empreendedorismo, fotografia, drones e inteligência artificial",
    "Fortalecer o Guará Hub e o Coworking Municipal",
    "Continuidade do Projeto 60+"
   ],
   "texto": [
    {
     "p": "Ao longo de 2026, a Secretaria Municipal de Ciência, Tecnologia e Inovação de Guarapuava desenvolveu ações para ampliar o acesso à tecnologia, incentivar o empreendedorismo e fortalecer o ecossistema de inovação no município. Com projetos voltados a diferentes faixas etárias, atividades de formação e parcerias com instituições de ensino e organizações, o trabalho buscou transformar conhecimento e tecnologia em oportunidades para a população."
    },
    {
     "p": "Entre os destaques estão os projetos desenvolvidos pelo Centro de Inovação, que levaram experiências práticas de ciência e tecnologia a crianças, estudantes e educadores. O Rotas da Exploração realizou 14 atividades, com aproximadamente 500 alunos participantes. Já o Guarabot promoveu 30 encontros, atendendo 40 alunos com atividades de robótica e tecnologia."
    },
    {
     "p": "O Geração Inovadora contou com oito encontros e a participação de 450 estudantes, com foco na criatividade, no empreendedorismo e no desenvolvimento de soluções. O Inova 3D realizou 30 oficinas, distribuídas em cinco turmas, capacitando 170 alunos em modelagem, criação e impressão tridimensional. Também foram realizadas duas edições do Férias com Inovação, que atenderam 140 crianças, e três Oficinas de Empreendedorismo e Inovação, com 105 estudantes participantes."
    },
    {
     "p": "A formação dos profissionais da educação também integrou as ações da Secretaria. Foram realizadas dez atividades e encontros de capacitação, que somaram 307 participações de educadores. Os conteúdos envolveram robótica educacional, empreendedorismo inovador, ideação e novas ferramentas digitais."
    },
    {
     "h": "Inclusão digital e novos espaços"
    },
    {
     "p": "A inclusão digital foi trabalhada com públicos de diferentes idades. Um dos destaques foi o Projeto 60+ Conectando Gerações, que atendeu 60 pessoas idosas em atividades realizadas na Secretaria e no Complexo do Idoso."
    },
    {
     "p": "A programação incluiu oficinas práticas de utilização de smartphones, segurança na internet, prevenção de golpes, educação financeira e estímulo ao raciocínio lógico. A iniciativa contou com a participação da Unicentro, da OAB – Subseção Guarapuava, do Departamento de Matemática e da Cresol."
    },
    {
     "p": "Outro avanço foi a consolidação do Coworking Municipal, inaugurado em 18 de junho. O espaço público oferece estrutura para trabalho, reuniões, capacitações, gravações e encontros, além de estimular a colaboração e a conexão entre profissionais, empreendedores e instituições. Desde a inauguração, foram registradas 40 agendas de utilização dos espaços, 307 reservas de estações de trabalho e mais de 600 atendimentos."
    },
    {
     "h": "Reconhecimento e fortalecimento da inovação"
    },
    {
     "p": "Em 2026, Guarapuava também conquistou reconhecimento em premiações estaduais e nacionais. O município alcançou o primeiro lugar na categoria Tecnologia e Inovação do Prêmio Gestor Público Paraná, com o projeto “Ecossistema de Inovação: A Governança que Conecta Cidadãos ao Futuro”."
    },
    {
     "p": "Outro destaque foi o primeiro lugar no Prêmio Nacional Sebrae Prefeitura Empreendedora, na categoria Empreendedorismo na Escola. As conquistas reconhecem iniciativas desenvolvidas pelo município para estimular a inovação, a educação empreendedora e a articulação entre diferentes setores."
    },
    {
     "p": "A Secretaria também promoveu a primeira edição do Prêmio Lobo-guará, que recebeu 266 inscrições em quatro categorias: Professor Inovador, Projeto Inovador, Mulher Inovadora e Pesquisador Inovador. A iniciativa busca valorizar pessoas e projetos que contribuem para o desenvolvimento científico, tecnológico e inovador de Guarapuava."
    },
    {
     "p": "O fortalecimento do Guará Hub - Centro de Inovação e do Coworking Municipal também contribuiu para aproximar empreendedores, empresas, universidades, pesquisadores e poder público. Entre as atividades realizadas estão o Inova Conexões, os encontros DevParaná, oficinas de inovação aberta, capacitações e orientações sobre editais e oportunidades de financiamento."
    },
    {
     "p": "Esse trabalho contou com parcerias de instituições como Unicentro, UTFPR, UniGuairacá, SEBRAE, ACIG, Cresol e OAB – Subseção Guarapuava, além de escolas, departamentos municipais e organizações da sociedade civil."
    },
    {
     "h": "Perspectivas para 2027"
    },
    {
     "p": "Para 2027, a Secretaria prevê dar continuidade aos projetos educacionais, ampliando as experiências de robótica, programação, impressão 3D, realidade virtual e pensamento computacional. A formação de professores e a continuidade do Projeto 60+ também estão entre as prioridades."
    },
    {
     "p": "A proposta inclui ainda ampliar as oportunidades de qualificação para a população, com cursos e atividades relacionados ao empreendedorismo, fotografia, redes, drones e inteligência artificial."
    },
    {
     "p": "Outro eixo será fortalecer o Guará Hub e o Coworking Municipal, ampliando as conexões entre empreendedores, empresas, universidades, pesquisadores e poder público. A continuidade das ações de governança, o incentivo à pesquisa e a valorização de talentos locais também integram o planejamento."
    },
    {
     "p": "O objetivo é fazer com que a ciência, a tecnologia e a inovação cheguem a cada vez mais pessoas, escolas, bairros, empresas e instituições, contribuindo para o desenvolvimento de Guarapuava."
    }
   ]
  },
  {
   "id": "meio-ambiente",
   "nome": "Meio Ambiente",
   "orgao": "Secretaria Municipal de Meio Ambiente",
   "cor": "green",
   "titulo": "Meio Ambiente retoma coleta seletiva, revitaliza espaços públicos e inicia construção da UVR em Guarapuava",
   "linha": "Melhorias em parques, ações de educação ambiental, proteção animal e projetos de sustentabilidade marcaram o trabalho da Secretaria em 2026, com novas iniciativas previstas para o próximo ano.",
   "numeros": [
    {
     "valor": "R$ 3 mi",
     "rotulo": "na UVR, com a Itaipu Binacional"
    },
    {
     "valor": "2 mil+",
     "rotulo": "animais castrados pelo Castrapet"
    },
    {
     "valor": "570",
     "rotulo": "resgates de animais em risco"
    },
    {
     "valor": "91",
     "rotulo": "adoções de animais"
    }
   ],
   "destaques": [
    "Coleta seletiva retomada em 10 de agosto, com caminhões de identidade visual nova.",
    "O chafariz do Parque das Araucárias voltou a funcionar, com parquinho e bancos novos.",
    "Compostagem chegou aos CMEIs, além das escolas.",
    "Plantio de cerejeiras, ipês e liquidâmbares no Parque do Lago, na Praça 9 de Dezembro e no Parque das Araucárias.",
    "Patrulha Ambiental com o Pelotão Esperança do 26º GAC."
   ],
   "fala": {
    "texto": "Nosso compromisso é continuar trabalhando, planejando e construindo soluções.",
    "autor": "Paulo Lima",
    "cargo": "secretário de Meio Ambiente"
   },
   "futuro": [
    "UVR concluída e em funcionamento (contrato prevê junho de 2027)",
    "Pista de caminhada acessível no Parque das Araucárias (depende de autorização federal)",
    "Compostagem em 15 escolas e oito hortas comunitárias até dezembro de 2027",
    "Corredores Verdes: 3.600 árvores nativas (aguarda financiamento federal)"
   ],
   "texto": [
    {
     "p": "A Secretaria Municipal de Meio Ambiente de Guarapuava desenvolveu, ao longo de 2026, ações voltadas à preservação ambiental, à melhoria dos espaços públicos e ao fortalecimento de serviços que contribuem para a qualidade de vida da população. Entre os destaques estão a retomada da coleta seletiva, a revitalização de estruturas do Parque Natural Municipal das Araucárias e o início da construção da Unidade de Valorização de Recicláveis (UVR)."
    },
    {
     "p": "No Parque das Araucárias, o chafariz voltou a funcionar após anos de inatividade. O espaço também recebeu parquinho com brinquedos para as crianças e bancos, ampliando as opções de lazer, descanso e convivência para os visitantes. A Secretaria ainda promoveu melhorias na estrutura interna e externa de suas instalações."
    },
    {
     "h": "Coleta seletiva e valorização dos recicláveis"
    },
    {
     "p": "Um dos principais avanços do ano foi a retomada oficial da coleta seletiva, em 10 de agosto, acompanhada da renovação da identidade visual dos caminhões e do fortalecimento das ações de apoio aos catadores de materiais recicláveis."
    },
    {
     "p": "A Secretaria também ampliou o projeto de compostagem, que passou a atender Centros Municipais de Educação Infantil (CMEIs), além das escolas. A iniciativa integra ações de sustentabilidade e educação ambiental, com planejamento de expansão para outras unidades municipais em 2027."
    },
    {
     "p": "A Feira Sustentável, realizada em parceria com as Secretarias de Agricultura e de Assistência Social, foi reestruturada e passou a beneficiar diretamente 120 famílias em situação de vulnerabilidade por semana. O projeto une segurança alimentar, economia solidária e destinação adequada dos materiais recicláveis."
    },
    {
     "h": "Construção da UVR é destaque do ano"
    },
    {
     "p": "Outro projeto importante iniciado em 2026 foi a construção da Unidade de Valorização de Recicláveis (UVR), no bairro Cascavel, na Avenida Aragão de Mattos Leão Filho. A obra conta com investimento de aproximadamente R$ 3 milhões, por meio de convênio com a Itaipu Binacional e contrapartida do Município."
    },
    {
     "p": "A unidade terá estrutura para recebimento, triagem e armazenamento de materiais recicláveis, além de espaços de apoio aos trabalhadores. O empreendimento vai beneficiar diretamente 35 famílias acompanhadas pelo Programa Vida Digna e será a base de trabalho da associação de catadores que elas formarão."
    },
    {
     "p": "A conclusão da obra está prevista em contrato para junho de 2027. No próximo ano, a Secretaria pretende finalizar a estrutura, instalar os equipamentos e iniciar o funcionamento da unidade."
    },
    {
     "h": "Arborização, educação ambiental e proteção animal"
    },
    {
     "p": "Durante o ano, também foram realizadas ações de arborização e recuperação de áreas verdes, com distribuição de mudas à população e plantios de cerejeiras, ipês e liquidâmbares em espaços como o Parque do Lago, a Praça 9 de Dezembro e o Parque das Araucárias. Mudas de espécies nativas também foram destinadas à recuperação de nascentes."
    },
    {
     "p": "As atividades de educação ambiental envolveram escolas e comunidades, com palestras, trilhas, oficinas de papel reciclado, teatro sobre resíduos sólidos e plantio de árvores com crianças. Entre as iniciativas, esteve o Projeto Patrulha Ambiental, realizado em parceria com o Pelotão Esperança do 26º GAC."
    },
    {
     "p": "Na proteção animal, de janeiro a outubro, foram registrados 927 atendimentos de ocorrências envolvendo animais em situação de rua, 570 resgates de animais em risco, 91 adoções e 611 autorizações para consultas veterinárias gratuitas destinadas a tutores inscritos no CadÚnico. A fiscalização e o acompanhamento de denúncias de maus-tratos somaram 653 registros no período. Os programas de castração também avançaram, com mais de dois mil animais atendidos pelo Castrapet Guarapuava entre janeiro e novembro."
    },
    {
     "h": "Projetos e metas para 2027"
    },
    {
     "p": "Para 2027, a Secretaria prevê novos investimentos e a continuidade de projetos ambientais. No Parque Natural Municipal das Araucárias, está planejada a construção de uma pista de caminhada acessível, com banheiros e áreas de descanso. A licitação foi concluída, e o início da obra depende de autorização do Governo Federal. O projeto conta com recursos de quase R$ 1 milhão do Ministério do Esporte."
    },
    {
     "p": "O programa de compostagem e agricultura urbana também será ampliado. Atualmente, atende nove unidades de ensino e conta com cinco hortas comunitárias. A meta até o fim do convênio, em dezembro de 2027, é alcançar 15 escolas municipais, 7.500 alunos, oito hortas comunitárias e cinco grandes geradores de resíduos."
    },
    {
     "p": "Outro projeto preparado é o Corredores Verdes de Guarapuava, que prevê o plantio de 3.600 árvores nativas, com investimento estimado em R$ 2 milhões, aguardando financiamento federal. A Secretaria também trabalha para concluir o Mapa Municipal de Riscos e Vulnerabilidades Climáticas."
    },
    {
     "h": "Avaliação e próximos passos"
    },
    {
     "p": "O secretário de Meio Ambiente, Paulo Lima, avalia que 2026 foi um período de desafios e conquistas, com avanços na estrutura da Secretaria, na coleta seletiva e na articulação para garantir recursos destinados ao saneamento ambiental. “Estar à frente da Secretaria neste período tem sido um grande desafio, mas também uma oportunidade de aprendizado e de importantes conquistas. Nosso compromisso é continuar trabalhando, planejando e construindo soluções. Para 2027, esperamos colocar em prática novos projetos que contribuam para o desenvolvimento do nosso município, tornando nossa cidade cada vez mais sustentável, inovadora e preparada para o futuro”, destaca."
    }
   ]
  },
  {
   "id": "mulheres",
   "nome": "Políticas para as Mulheres",
   "orgao": "Secretaria Municipal de Políticas Públicas para as Mulheres",
   "cor": "orange",
   "titulo": "Políticas para as Mulheres avança no acolhimento, na proteção e na autonomia feminina no ano de 2026",
   "linha": "Ano foi marcado pela inauguração do Centro de Referência da Mulher Brasileira, ampliação das oportunidades de qualificação profissional e fortalecimento da Rede de Enfrentamento à Violência contra as Mulheres.",
   "numeros": [
    {
     "valor": "1.172",
     "rotulo": "atendimentos no Centro de Referência da Mulher no 1º semestre"
    },
    {
     "valor": "226",
     "rotulo": "novas mulheres atendidas de janeiro a junho"
    },
    {
     "valor": "392",
     "rotulo": "certificações no Protagoniza Mulher"
    },
    {
     "valor": "26",
     "rotulo": "artesãs e artesãos na Casa do Artesanato"
    }
   ],
   "destaques": [
    "Inauguração do Centro de Referência da Mulher Brasileira – Tatiane Spitzner.",
    "Casa do Artesanato aberta em maio, na Praça 9 de Dezembro.",
    "19 cursos itinerantes, com 338 vagas.",
    "Capacitação de 32 horas com o Instituto Maria da Penha para a Rede de Enfrentamento.",
    "Conquista da Casa da Mulher Paranaense para Guarapuava."
   ],
   "fala": {
    "texto": "Para 2027, estão previstas a implementação do Plano Municipal 2027/2031, a continuidade do Protagoniza Mulher e o fortalecimento das ações realizadas com o sistema Mulher Segura.",
    "autor": "Laura Maria Vasconcellos",
    "cargo": "secretária municipal de Políticas Públicas para as Mulheres"
   },
   "futuro": [
    "Plano Municipal de Políticas para as Mulheres 2027/2031",
    "Protagoniza Mulher e sistema Mulher Segura",
    "Protagoniza Conecta e duas turmas do LiderEla, conforme recursos e parcerias"
   ],
   "texto": [
    {
     "p": "Ao longo de 2026, a Prefeitura de Guarapuava, por meio da Secretaria Municipal de Políticas Públicas para as Mulheres, desenvolveu ações voltadas ao acolhimento, à proteção, à prevenção da violência e à promoção da autonomia feminina. Entre os principais marcos do ano estão a inauguração do Centro de Referência da Mulher Brasileira – Tatiane Spitzner, a abertura da Casa do Artesanato e a ampliação das iniciativas de qualificação profissional."
    },
    {
     "p": "Inaugurado neste ano, o Centro de Referência da Mulher Brasileira – Tatiane Spitzner passou a oferecer um espaço próprio para o atendimento especializado às mulheres, com acolhimento e acompanhamento multiprofissional. O serviço disponibiliza atendimento social e psicológico, orientação jurídica e articulação com os demais serviços da Rede de Enfrentamento à Violência contra as Mulheres. No primeiro semestre de 2026, o Centro registrou 226 novas mulheres atendidas, 1.172 atendimentos, 749 encaminhamentos e 773 buscas ativas. Os números correspondem ao período de janeiro a junho e demonstram a importância do serviço no acolhimento e acompanhamento das mulheres no município."
    },
    {
     "p": "Outro destaque da secretaria foi a inauguração da Casa do Artesanato, em maio, na Praça 9 de Dezembro. O espaço conta com 26 artesãs e artesãos cadastrados e oferece um local permanente para a exposição e comercialização da produção local, contribuindo para a valorização do trabalho artesanal e a geração de renda."
    },
    {
     "p": "Na área de conscientização e prevenção, a Secretaria participou de diferentes iniciativas ao longo do ano. Entre elas, a campanha alusiva ao Dia Internacional pela Eliminação da Violência contra as Mulheres, celebrado em 25 de novembro, com foco na violência digital. Também esteve envolvida na realização do Dia D do Outubro Rosa, em parceria com a Secretaria Municipal de Saúde e mais de 40 instituições, com atividades de informação, prevenção, autocuidado e integração das famílias, além da Caminhada Rosa. Os exames e atendimentos realizados pela Carreta Rosa foram conduzidos pela Secretaria de Saúde, em parceria com o Governo do Estado."
    },
    {
     "p": "A qualificação profissional e o incentivo à independência financeira também estiveram entre as prioridades. Por meio do Protagoniza Mulher, foram registradas 392 certificações em 2026. A iniciativa também contou com a oferta de 19 cursos itinerantes, disponibilizando 338 vagas, além da participação de quatro alunas em um curso de drones."
    },
    {
     "p": "O trabalho de fortalecimento das políticas públicas também contemplou os profissionais que integram a Rede de Enfrentamento. Durante o ano, foram promovidas formações sobre o fluxo de atendimento à violência sexual, o papel das escolas no enfrentamento à violência, fundamentos sobre poder e violência, atuação em rede e intervenção com autores de violência por parceiros íntimos. Em novembro, foi realizada uma capacitação de 32 horas com o Instituto Maria da Penha, direcionada aos profissionais da Rede e dos serviços especializados."
    },
    {
     "p": "As iniciativas foram desenvolvidas por meio de parcerias com as Secretarias Municipais de Saúde e Educação, o Governo do Estado, o Instituto Maria da Penha, o SENAC, a UTFPR, instituições de ensino superior e organizações que integram a Rede de Enfrentamento. A articulação entre os diferentes setores contribuiu para ampliar as ações de formação, prevenção, qualificação profissional e atendimento às mulheres."
    },
    {
     "p": "Entre os avanços institucionais de 2026 também estão a conquista da Casa da Mulher Paranaense para Guarapuava e a formalização do termo de doação do sistema Mulher Segura. O município ainda sediou a abertura da terceira temporada da Caravana Paraná Unido pelas Mulheres, com o tema “As Protagonistas”, iniciativa voltada ao fortalecimento das políticas públicas para as mulheres nos municípios paranaenses."
    },
    {
     "p": "Outro passo importante foi a elaboração do Plano Municipal de Políticas Públicas para as Mulheres 2027/2031 e da proposta de atualização da legislação da Rede de Enfrentamento, ambos em tramitação. A representação de Guarapuava nas discussões estaduais também foi ampliada com a diplomação da secretária Laura Maria Vasconcellos para integrar o Colégio de Gestoras de Políticas para as Mulheres do Paraná, no mandato de 2026/2028."
    },
    {
     "p": "Segundo a secretária municipal de Políticas Públicas para as Mulheres, Laura Maria Vasconcellos, o trabalho terá continuidade em 2027, com novas iniciativas voltadas ao fortalecimento das políticas públicas para as mulheres. “Para 2027, estão previstas a implementação do Plano Municipal 2027/2031, a continuidade do Protagoniza Mulher e o fortalecimento das ações realizadas com o sistema Mulher Segura. Também estão em planejamento novas ações de formação e prevenção, o Protagoniza Conecta e duas turmas do LiderEla, conforme a confirmação de recursos e parcerias”, destaca."
    }
   ]
  },
  {
   "id": "ouvidoria",
   "nome": "Ouvidoria",
   "orgao": "Ouvidoria Geral do Município",
   "cor": "indigo",
   "titulo": "Ouvidoria de Guarapuava recebe 7.500 solicitações e encerra quase 90% das demandas",
   "linha": "Do total de demandas recebidas, 6.697 foram encerradas; espaço próprio de atendimento, divulgação do telefone 156 e integração com as Secretarias também marcaram o ano.",
   "numeros": [
    {
     "valor": "7.500",
     "rotulo": "manifestações recebidas, recorde dos últimos anos"
    },
    {
     "valor": "89%",
     "rotulo": "das demandas encerradas"
    },
    {
     "valor": "6.697",
     "rotulo": "demandas encerradas"
    },
    {
     "valor": "156",
     "rotulo": "o telefone da Ouvidoria"
    }
   ],
   "destaques": [
    "Espaço da Ouvidoria na parte frontal do Paço Municipal.",
    "Adesivos com o 156 em todos os veículos oficiais.",
    "Capacitação com o Ouvidor-Geral do TCE-PR para os interlocutores das secretarias."
   ],
   "fala": {
    "texto": "O ano de 2026 foi muito produtivo para a Ouvidoria Municipal, com recorde no número de protocolos recebidos, demonstrando o maior acesso da população aos canais de atendimento e a confiança no trabalho realizado.",
    "autor": "Romeu Rocha Junior",
    "cargo": "ouvidor-geral do Município"
   },
   "futuro": [
    "Mais capacitação da equipe",
    "Reuniões periódicas com os interlocutores das secretarias",
    "Oficinas com órgãos de controle externo"
   ],
   "texto": [
    {
     "p": "A Ouvidoria Geral do Município de Guarapuava registrou, em 2026, o maior número de manifestações dos últimos anos. Em 2026, foram recebidas 7.500 demandas da população, das quais 6.697 já foram encerradas, o equivalente a 89,29% do total. O resultado demonstra a ampliação do acesso aos canais de atendimento e o trabalho de acompanhamento realizado em conjunto com as Secretarias Municipais."
    },
    {
     "p": "A Ouvidoria avançou na estrutura de atendimento e na aproximação com os cidadãos. Um dos destaques foi a consolidação do Espaço da Ouvidoria, que passou a contar com um ambiente próprio, acessível e acolhedor, na parte frontal do Paço Municipal. A estrutura facilita o atendimento presencial e fortalece o serviço como canal de comunicação entre a população e a Administração Municipal."
    },
    {
     "p": "Outra iniciativa foi a ampliação da divulgação do telefone 156, principal canal de contato da população com a Ouvidoria. Para facilitar o acesso à informação, foram instalados adesivos com o número em todos os veículos oficiais do Município, aumentando a visibilidade do serviço e incentivando os moradores a utilizarem os canais disponíveis."
    },
    {
     "p": "O trabalho também foi fortalecido pela integração com as Secretarias Municipais. Por meio do contato permanente com os interlocutores de cada pasta, a Ouvidoria realiza o encaminhamento das manifestações aos setores responsáveis e acompanha os prazos e as respostas, contribuindo para dar mais organização e agilidade ao atendimento."
    },
    {
     "p": "Nesse processo, uma das ações de destaque foi a capacitação com a participação do Ouvidor-Geral do Tribunal de Contas do Estado do Paraná (TCE-PR). A atividade foi voltada à qualificação do atendimento, ao fortalecimento dos procedimentos e à integração dos profissionais que atuam como interlocutores nas Secretarias."
    },
    {
     "p": "Para o ouvidor-geral do Município, Romeu Rocha Junior, os resultados de 2026 demonstram a confiança da população no serviço e o reconhecimento do trabalho realizado pelas equipes municipais. “O ano de 2026 foi muito produtivo para a Ouvidoria Municipal, com recorde no número de protocolos recebidos, demonstrando o maior acesso da população aos canais de atendimento e a confiança no trabalho realizado. Também registramos diversos elogios aos servidores e às equipes municipais, evidenciando o reconhecimento da população pelos serviços prestados”, destaca."
    },
    {
     "p": "As manifestações recebidas também são importantes instrumentos para identificar necessidades e oportunidades de melhoria nos serviços públicos. Enquanto reclamações e solicitações apontam situações que precisam de atenção, sugestões apresentam novas possibilidades e elogios reconhecem o trabalho dos servidores e das equipes. Essas informações são encaminhadas às áreas responsáveis e contribuem para orientar providências e aprimorar os atendimentos."
    },
    {
     "p": "Para 2027, a Ouvidoria pretende intensificar as capacitações da equipe, promover reuniões periódicas com os interlocutores das Secretarias e desenvolver oficinas e atividades em parceria com órgãos de controle externo. A proposta é fortalecer a integração entre os setores, padronizar procedimentos e qualificar ainda mais as respostas oferecidas à população. “Para o próximo ano, a expectativa é dar continuidade a esse trabalho, investindo na capacitação, na integração com as Secretarias e na melhoria dos procedimentos, sempre mantendo o compromisso com um atendimento de excelência, acolhedor e efetivo à população”, conclui Romeu."
    }
   ]
  },
  {
   "id": "planejamento",
   "nome": "Planejamento e Urbanismo",
   "orgao": "Secretaria Municipal de Planejamento e Urbanismo",
   "cor": "navy",
   "titulo": "Planejamento de Guarapuava estrutura projetos que somam R$ 153,9 milhões em investimentos para o município",
   "linha": "Com 19 convênios formalizados e R$ 26,5 milhões em obras e ações já iniciadas, Secretaria avança na elaboração de projetos e na busca por recursos para infraestrutura, saúde e serviços públicos",
   "numeros": [
    {
     "valor": "R$ 153,9 mi",
     "rotulo": "em projetos estruturados no ciclo 2025/2026"
    },
    {
     "valor": "R$ 26,5 mi",
     "rotulo": "em obras e ações já iniciadas"
    },
    {
     "valor": "19",
     "rotulo": "convênios formalizados com o Governo do Estado"
    },
    {
     "valor": "R$ 127,4 mi",
     "rotulo": "aguardando liberação estadual"
    }
   ],
   "destaques": [
    "Em execução: Trincheira da PR-466 e pavimentação da Via Marginal à PR-466.",
    "Mercado Municipal: R$ 20,5 milhões previstos.",
    "R$ 83 milhões em pavimentação e recape, incluindo a estrada do Junqueira e a ligação entre Palmeirinha e Embaú.",
    "R$ 4,1 milhões para reformar a UPA Batel e implantar a UBS João Gelinski.",
    "R$ 5,2 milhões para renovar a frota da Guarda Municipal e da SURG."
   ],
   "fala": null,
   "futuro": [
    "Liberação dos recursos dos 19 convênios para licitar e iniciar as obras"
   ],
   "texto": [
    {
     "p": "A Secretaria Municipal de Planejamento e Urbanismo de Guarapuava desenvolveu, ao longo de 2026, ações voltadas à elaboração de projetos, planejamento de investimentos e captação de recursos para o desenvolvimento do município. O trabalho envolve estudos técnicos, projetos executivos, análises de viabilidade e articulação com o Governo do Estado para viabilizar obras e melhorias em diferentes áreas."
    },
    {
     "p": "Entre os principais resultados está a estruturação de um conjunto de projetos que soma R$ 153,9 milhões para o ciclo 2025/2026. Desse total, R$ 26,5 milhões correspondem a obras e ações já iniciadas, enquanto outros R$ 127,4 milhões estão distribuídos em 19 convênios formalizados com o Governo do Estado, que aguardam autorização orçamentária e liberação dos recursos estaduais."
    },
    {
     "h": "Projetos e obras em andamento"
    },
    {
     "p": "Entre as iniciativas que já avançaram para a fase de execução estão a construção da Trincheira da Rodovia PR-466, a pavimentação da Via Marginal à PR-466 e o fornecimento de maquinário para a patrulha agrícola, fortalecendo também o atendimento ao setor rural."
    },
    {
     "p": "Esses investimentos representam parte do planejamento desenvolvido pela Secretaria para atender às necessidades de infraestrutura e mobilidade, além de oferecer melhores condições de trabalho e atendimento às comunidades do município."
    },
    {
     "h": "Projetos estruturados para novos investimentos"
    },
    {
     "p": "Outra frente importante foi a conclusão dos processos técnicos e administrativos de 19 convênios, que totalizam R$ 127,4 milhões. Os projetos estão estruturados e aguardam a validação orçamentária e a transferência dos recursos pelo Governo do Estado para avançar às etapas de licitação e execução."
    },
    {
     "p": "Entre as propostas de maior destaque está a construção do Mercado Municipal, com investimento previsto de R$ 20,5 milhões. O espaço tem como objetivo fortalecer o comércio local e contribuir para o desenvolvimento da agricultura familiar."
    },
    {
     "p": "Na área da saúde, os projetos somam R$ 4,1 milhões e contemplam a reforma da Unidade de Pronto Atendimento (UPA) Batel e a implantação da Unidade Básica de Saúde (UBS) João Gelinski."
    },
    {
     "p": "A infraestrutura viária concentra uma das maiores parcelas dos recursos previstos, com R$ 83 milhões destinados a projetos de pavimentação em concreto na estrada do Junqueira, ligação viária entre Palmeirinha e Embaú e recapeamento asfáltico em diferentes trechos urbanos."
    },
    {
     "p": "Também estão previstos R$ 5,2 milhões para segurança e operações urbanas, com projetos de modernização e renovação da frota utilizada pela Guarda Municipal e pela Companhia de Serviços de Urbanização de Guarapuava (SURG)."
    },
    {
     "p": "A elaboração dos projetos e a conclusão dos trâmites técnicos e administrativos representam etapas importantes para viabilizar novos investimentos. Com essa organização, o município mantém as propostas preparadas para avançar assim que houver autorização e descentralização dos recursos estaduais."
    },
    {
     "h": "Planejamento para o desenvolvimento do município"
    },
    {
     "p": "O trabalho da Secretaria de Planejamento e Urbanismo também envolve a organização das demandas municipais e a preparação de projetos que possam transformar necessidades da população em propostas tecnicamente estruturadas e aptas à captação de recursos."
    },
    {
     "p": "A expectativa da Secretaria Municipal de Planejamento e Urbanismo é dar continuidade à articulação com o Governo do Estado e avançar na viabilização dos projetos já apresentados. Com as etapas técnicas e administrativas concluídas pelo município, o objetivo é obter a liberação dos recursos previstos nos 19 convênios formalizados e possibilitar o início de novas licitações e obras. A iniciativa busca transformar os projetos em melhorias para a população, ampliando os investimentos em infraestrutura, saúde e serviços públicos."
    },
    {
     "p": "Para 2027, a Secretaria seguirá acompanhando os processos junto aos órgãos estaduais, buscando a liberação dos recursos e o avanço das etapas necessárias para a execução dos projetos. A expectativa é ampliar a capacidade de investimento do município e dar continuidade ao planejamento de obras e melhorias em diferentes regiões de Guarapuava."
    }
   ]
  },
  {
   "id": "procon",
   "nome": "Procon",
   "orgao": "Superintendência Municipal de Proteção e Defesa do Consumidor",
   "cor": "yellow",
   "titulo": "Procon de Guarapuava atende 4.920 consumidores e amplia ações de orientação em 2026",
   "linha": "Atuação envolveu atendimento à população, fiscalização do comércio, audiências de conciliação e participação em ações nos bairros. Para 2027, a proposta é fortalecer projetos educativos e ampliar o acesso à informação sobre os direitos do consumidor",
   "numeros": [
    {
     "valor": "4.920",
     "rotulo": "atendimentos até 3 de dezembro"
    }
   ],
   "destaques": [
    "Principais reclamações: telefonia, empréstimos consignados e renegociação de dívidas bancárias.",
    "Audiências de conciliação entre consumidores e empresas.",
    "Atendimento nos bairros com o Meu Bairro Mais Feliz e orientação às pessoas idosas.",
    "Vídeos nas redes sociais explicando os direitos do consumidor."
   ],
   "fala": null,
   "futuro": [
    "Procon 60+",
    "Procon nas Escolas, com um mascote institucional",
    "Procon de Olho no Combustível"
   ],
   "texto": [
    {
     "p": "A Superintendência Municipal de Proteção e Defesa do Consumidor (Procon) de Guarapuava realizou 4.920 atendimentos até o dia 3 de dezembro de 2026. Ao longo do ano, o órgão manteve o trabalho de orientação aos consumidores, fiscalização de estabelecimentos comerciais e mediação de conflitos entre clientes e fornecedores, buscando garantir o respeito aos direitos previstos na legislação."
    },
    {
     "p": "Entre as principais demandas recebidas estão reclamações relacionadas a empresas de telefonia, instituições que oferecem empréstimos consignados e solicitações de renegociação de dívidas bancárias. Os atendimentos também envolveram serviços financeiros, apoio jurídico, fiscalização de estabelecimentos e audiências de conciliação."
    },
    {
     "h": "Atendimento e resolução de demandas"
    },
    {
     "p": "Uma das principais frentes de trabalho do Procon é a busca por soluções para os problemas apresentados pelos consumidores. Grande parte das demandas é encaminhada inicialmente por contato telefônico ou e-mail com as empresas reclamadas. Quando não há resolução por esses meios, o órgão pode abrir processo administrativo ou agendar uma audiência de conciliação."
    },
    {
     "p": "Durante as audiências, a equipe busca construir uma solução consensual entre as partes. Quando isso não é possível, o consumidor recebe orientações sobre os caminhos disponíveis para buscar seus direitos na Justiça."
    },
    {
     "p": "A fiscalização também ocorre de forma contínua. A partir das denúncias recebidas, a equipe orienta e instrui os fornecedores, procurando encaminhar cada situação de maneira ágil e eficiente."
    },
    {
     "h": "Procon mais próximo da população"
    },
    {
     "p": "Em parceria com outras secretarias municipais, o Procon participou do programa Meu Bairro Mais Feliz, levando orientações e recebendo reclamações diretamente nas comunidades. A equipe também acompanha atividades realizadas nos bairros e distritos sempre que solicitada, com destaque para ações em parceria com a Secretaria de Assistência Social, especialmente voltadas à orientação das pessoas idosas."
    },
    {
     "p": "Outra iniciativa foi a participação em ações do Outubro Rosa, com atividades de conscientização sobre a importância do autoconhecimento e do cuidado com a saúde. O órgão também investiu em informação e educação para o consumo. Foram produzidos e divulgados vídeos nas redes sociais explicando o papel do Procon e a importância dos serviços oferecidos em Guarapuava. Além disso, a estrutura da unidade foi disponibilizada para estudantes interessados em conhecer o funcionamento do órgão e a forma como são tratadas as demandas da população."
    },
    {
     "h": "Projetos para 2027"
    },
    {
     "p": "Para o próximo ano, a equipe pretende consolidar e ampliar três iniciativas: Procon 60+, Procon nas Escolas e Procon de Olho no Combustível. A proposta também prevê o fortalecimento das ações educativas e preventivas, incluindo a criação de um mascote institucional para aproximar o diálogo com os estudantes."
    },
    {
     "p": "A expectativa é dar continuidade ao trabalho de atendimento, orientação e fiscalização, tornando os serviços cada vez mais acessíveis à população e fortalecendo a divulgação dos direitos dos consumidores."
    }
   ]
  },
  {
   "id": "saude",
   "nome": "Saúde",
   "orgao": "Secretaria Municipal de Saúde",
   "cor": "blue",
   "titulo": "Saúde de Guarapuava investe em equipamentos, amplia exames e fortalece atendimento à população em 2026",
   "linha": "Mais de R$ 2,8 milhões em equipamentos, telessaúde em oito unidades, ações de saúde da mulher e da criança e milhares de atendimentos marcaram o trabalho da Secretaria Municipal de Saúde durante o ano.",
   "numeros": [
    {
     "valor": "152.971",
     "rotulo": "doses de vacina aplicadas até 30 de novembro"
    },
    {
     "valor": "R$ 2,8 mi",
     "rotulo": "em 3.417 equipamentos e móveis para a atenção primária"
    },
    {
     "valor": "5.667",
     "rotulo": "atendimentos no mutirão de oftalmologia"
    },
    {
     "valor": "2.104",
     "rotulo": "visitas do Mamãe-Guará no pós-parto"
    }
   ],
   "destaques": [
    "Telessaúde em oito unidades, com R$ 1,6 milhão em retinógrafos, ultrassom portátil e eletrocardiógrafos.",
    "Centro de Saúde da Mulher: 6.580 consultas de ginecologia e obstetrícia até outubro.",
    "1.437 métodos contraceptivos de longa duração inseridos até novembro.",
    "Saúde bucal em 27 escolas e CMEIs pelo Programa Saúde na Escola.",
    "UBS do bairro 2000 e UBS do Guará concluídas."
   ],
   "fala": null,
   "futuro": [
    "Upinha Pediátrica (R$ 5,7 milhões, em obras)",
    "Nova estrutura do SAMU (65,76% executada)",
    "UBS Vila Bela II (65,51% executada)",
    "Obras do Apoio Rural, Morro Alto e Vila Carli"
   ],
   "texto": [
    {
     "p": "A Secretaria Municipal de Saúde de Guarapuava desenvolveu, ao longo de 2026, ações para ampliar o acesso da população aos serviços, fortalecer a estrutura das unidades e qualificar o atendimento em diferentes áreas. Entre os principais avanços estão a aquisição de equipamentos para a rede municipal, a implantação de recursos de telessaúde, os mutirões de saúde da mulher e o trabalho de prevenção realizado nas escolas."
    },
    {
     "h": "Mais de R$ 2,8 milhões em equipamentos para a rede municipal"
    },
    {
     "p": "Em 2026, Guarapuava concluiu um pacote de investimentos de R$ 2.878.729,97 em equipamentos e mobiliário para a Atenção Primária à Saúde. Ao todo, foram adquiridos 3.417 itens destinados às Estratégias Saúde da Família (ESFs), Unidades Básicas de Saúde (UBSs) e Centros de Atenção Psicossocial (CAPS)."
    },
    {
     "p": "Os equipamentos incluem aparelhos para exames, materiais de atendimento clínico, itens de urgência e emergência, equipamentos odontológicos, recursos para fisioterapia e mobiliário para melhorar o acolhimento dos usuários."
    },
    {
     "p": "Entre os destaques estão 17 desfibriladores externos automáticos, 50 kits de laringoscópio para atendimento de emergência, câmaras refrigeradas para conservação de vacinas e medicamentos, além de equipamentos para consultas ginecológicas, pediátricas e acompanhamento pré-natal."
    },
    {
     "p": "A Saúde Bucal também recebeu novos equipamentos para as equipes de 31 unidades de Estratégia Saúde da Família, incluindo autoclaves, compressores, micromotores, contra-ângulos e aparelhos de apoio aos procedimentos odontológicos."
    },
    {
     "h": "Telessaúde leva exames especializados para mais perto de casa"
    },
    {
     "p": "Um dos principais investimentos foi destinado à telessaúde, com R$ 1,6 milhão para equipar oito unidades de saúde: Bonsucesso, Centro George Karam, Entre Rios, Morro Alto, Santa Cruz, Vila Bela, Vila Carli e Xarquinho II."
    },
    {
     "p": "Cada unidade recebeu equipamentos como retinógrafo, ultrassom portátil, espirômetro, eletrocardiógrafo, dermatoscópio e otoscópio digital. Com a estrutura, exames e avaliações que antes poderiam exigir deslocamento para outros serviços passam a ter condições de ser realizados na própria unidade, com apoio de especialistas a distância."
    },
    {
     "p": "A iniciativa amplia a capacidade de atendimento da Atenção Primária e contribui para facilitar o acesso da população ao diagnóstico e ao acompanhamento de diferentes condições de saúde."
    },
    {
     "h": "Saúde da mulher e da criança amplia atendimentos"
    },
    {
     "p": "A saúde da mulher teve uma agenda importante de atendimentos e procedimentos em 2026. Até novembro, foram inseridos 1.437 métodos contraceptivos reversíveis de longa duração, como Implanon e dispositivos intrauterinos (DIUs), considerando mutirões, Centro de Saúde da Mulher e atendimento hospitalar."
    },
    {
     "p": "No Centro de Saúde da Mulher, até outubro, foram realizadas 6.580 consultas de ginecologia e obstetrícia, 2.283 consultas de pediatria de alto risco, 2.175 consultas com nutricionista e 1.261 exames de ecografia."
    },
    {
     "p": "As ações também incluíram o monitoramento de 2.992 gestantes atendidas em centros obstétricos e maternidades, além de 2.104 visitas hospitalares realizadas pela equipe do Programa Mamãe-Guará no período do pós-parto imediato. O acompanhamento contribui para orientar as famílias e organizar o primeiro atendimento do bebê na unidade de saúde de referência."
    },
    {
     "p": "Durante a Carreta Rosa, foram realizados 495 exames citopatológicos para prevenção do câncer do colo do útero. A estrutura também contribuiu para ampliar o acesso a exames de mamografia e ultrassonografia mamária."
    },
    {
     "h": "Mutirões ampliam o acesso a consultas e exames especializados"
    },
    {
     "p": "Ao longo de 2026, os mutirões também contribuíram para ampliar o acesso da população a consultas e exames especializados. Na oftalmologia, foram realizados 5.667 atendimentos, de um total de 7.060 agendamentos. Já na otorrinolaringologia, foram executadas 60 consultas, entre 141 agendadas, voltadas a pacientes com mais de 50 anos."
    },
    {
     "p": "Na área de saúde da mulher, por meio dos mutirões, foram realizados 928 exames de mamografia de rastreamento pelo sistema de saúde, além de 1.043 feitos em mutirão pela Carreta Rosa. A unidade móvel também realizou 356 ultrassonografias mamárias, fortalecendo as ações de prevenção e diagnóstico precoce do câncer de mama e 495 exames citopatológicos para prevenção do câncer do colo do útero."
    },
    {
     "h": "Saúde bucal chega a 27 instituições de ensino"
    },
    {
     "p": "As ações de prevenção também foram levadas às escolas por meio do Programa Saúde na Escola (PSE). Em 2026, as equipes odontológicas das unidades de saúde atenderam 27 instituições públicas de ensino, entre escolas e CMEIs, em diferentes bairros e distritos de Guarapuava."
    },
    {
     "p": "Durante as visitas, os profissionais realizaram avaliações, orientações sobre higiene bucal e encaminhamentos quando necessário. A iniciativa aproxima os serviços de saúde do ambiente escolar e incentiva hábitos de cuidado desde a infância."
    },
    {
     "h": "Vacinação e vigilância em saúde"
    },
    {
     "p": "Até 30 de novembro, Guarapuava havia administrado 152.971 doses de vacinas, incluindo 53.460 doses contra a influenza. As ações ocorreram nas unidades de saúde, no Centro Municipal de Imunização e em atividades externas realizadas em escolas, universidades, empresas, serviços públicos e eventos."
    },
    {
     "p": "A rede também recebeu novas câmaras para conservação de imunobiológicos, reforçando a estrutura de armazenamento e a segurança das vacinas."
    },
    {
     "p": "Na prevenção e no diagnóstico de infecções sexualmente transmissíveis, o Serviço de Assistência Especializada (SAE/CTA) realizou 8.843 testes rápidos e distribuiu 2.002 autotestes. O serviço também ampliou o acesso às estratégias de prevenção combinada do HIV, incluindo atendimentos relacionados à PrEP e à PEP."
    },
    {
     "p": "Na vigilância ambiental, o monitoramento do mosquito Aedes aegypti foi realizado por meio de 460 ovitrampas instaladas em 32 bairros e localidades. Até novembro, foram contabilizados 15.123 ovos, permitindo acompanhar a atividade do vetor e orientar ações de controle."
    },
    {
     "h": "Estrutura e prevenção para fortalecer o cuidado"
    },
    {
     "p": "Os resultados de 2026 também envolveram melhorias no acolhimento das unidades, renovação de mobiliário, equipamentos para reabilitação e capacitação das equipes. As ações contribuem para ampliar a capacidade de atendimento da rede municipal e oferecer mais recursos aos profissionais que atuam diretamente com a população."
    },
    {
     "p": "O trabalho da Secretaria segue voltado à qualificação dos serviços, à prevenção de doenças e à ampliação do acesso à saúde, com investimentos e iniciativas que aproximam o atendimento dos moradores de Guarapuava."
    },
    {
     "h": "Obras ampliam e qualificam a estrutura da rede municipal de saúde"
    },
    {
     "p": "A infraestrutura da rede municipal também recebeu investimentos ao longo de 2026, com obras de construção, ampliação e melhorias em unidades de saúde e serviços de atendimento. Entre os projetos, duas estruturas alcançaram 100% de execução: a Unidade Básica de Saúde (UBS) do bairro 2000, com valor vigente de R$ 1.888.675,09, e a UBS do Guará, com R$ 216.295,56."
    },
    {
     "p": "Outras seis obras estão em andamento. Entre elas estão a construção da Upinha Pediátrica, com investimento vigente de R$ 5.734.766,70 e 13,63% de execução; a estrutura do SAMU, com R$ 3.870.586,75 e 65,76% executados; e a UBS Vila Bela II, com R$ 3.111.295,14 e 65,51% de execução."
    },
    {
     "p": "Também seguem em execução as obras do Apoio Rural, com R$ 827.706,72 e 58,52% executados; Morro Alto, com R$ 269.025,16 e 32,10%; e Vila Carli, com R$ 351.411,41 e 38,42% de execução."
    },
    {
     "p": "Os investimentos fazem parte do trabalho de ampliação e qualificação da estrutura física da Saúde, buscando oferecer melhores condições de atendimento à população e de trabalho aos profissionais da rede municipal."
    }
   ]
  }
 ]
};
