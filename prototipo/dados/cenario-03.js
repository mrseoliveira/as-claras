// Cenário 3: a nota. Conflito com alguém que tem poder sobre ti. Às vezes a raiva não tem razão.
// Esquema igual ao do cenário 1 (ver comentário em cenario-01.js).
window.CENARIOS = window.CENARIOS || {};

window.CENARIOS.docente = {
  id: 'docente',
  numero: 3,
  titulo: 'A nota',
  resumo: 'Uma nota que parece injusta, e alguém com poder sobre ti.',
  outro: 'professor Vidal',
  nomeCurto: 'Prof. Vidal',
  pronome: 'ele',
  artigos: {
    o: 'o',
    ao: 'ao',
    do: 'do',
    no: 'no'
  },
  cena: {
    local: 'gabinete',
    outro: {
      pele: '#f0c7a8',
      camisola: '#4f6fc9',
      cabelo: '#b8b2c2',
      cabeloTipo: 'grisalho',
      oculos: true
    },
    aderecos: {
      eu: 'folha',
      outro: 'papeis'
    }
  },
  verdades: ['erro', 'criterio'],
  descricaoVerdade: {
    erro: 'o professor Vidal tinha trocado a tua grelha com a de outro grupo',
    criterio: 'a nota refletia a componente individual, onde a tua contribuição no repositório era baixa'
  },
  introducao: 'Game Design, projeto final. O teu grupo teve 14. Tu tiveste 9,4 e chumbaste à unidade curricular. O único comentário no Moodle diz «contribuição insuficiente». Hoje é dia de atendimento do professor Vidal.',
  gatilhos: {
    'injustiça': 'O primeiro gatilho da tua raiva foi a injustiça: o mesmo trabalho, notas diferentes. Com alguém que tem poder sobre ti, esta raiva costuma ficar presa entre explodir e calar.',
    'ameaça': 'O primeiro gatilho da tua raiva foi a ameaça de perder o ano. O medo aumenta a raiva e encurta a paciência para ouvir explicações.',
    desrespeito: 'O primeiro gatilho da tua raiva foi a falta de explicação. Sentir que não mereceste mais do que duas palavras também é uma forma de desrespeito.',
    curiosidade: 'Começaste por querer perceber a nota antes de a julgar.',
    evitamento: 'Começaste por desistir antes de perguntar. A raiva ficou baixa, mas a dúvida sobre a nota também ficou.'
  },
  exprJustifica: {
    erro: 'preocupado',
    criterio: 'calmo'
  },
  horas: ['11:21', '11:23', '11:26', '11:30', '11:34'],
  inicio: {
    hora: '11:20',
    exprEu: 'preocupado',
    narracao: 'Estás à porta do gabinete, com a pauta impressa na mão. O professor Vidal está a corrigir trabalhos.',
    pergunta: 'O que se passa contigo neste momento?',
    nota: 'Não há resposta certa. A opção mais próxima do que costuma acontecer contigo.',
    opcoes: [
      {
        texto: 'Fiz tanto como os outros. Isto não é justo.',
        lente: 'injustiça'
      },
      {
        texto: 'Se esta nota não mudar, perco o ano.',
        lente: 'ameaça'
      },
      {
        texto: 'Nem se deu ao trabalho de explicar. Duas palavras no Moodle.',
        lente: 'desrespeito'
      },
      {
        texto: 'Não percebo esta nota. Quero saber em que é que se baseou.',
        lente: 'curiosidade'
      },
      {
        texto: 'Não vale a pena. Os professores nunca mudam as notas.',
        lente: 'evitamento'
      }
    ]
  },
  abertura: {
    id: 'abertura',
    fala: 'Entre, entre. Diga.',
    respostas: {
      assertiva: '«Queria perceber a minha nota do projeto. O grupo teve 14 e eu 9,4, e o comentário não explica a diferença.»',
      agressiva: '«Vim por causa da nota. Isto é injusto e quero saber quem se enganou.»',
      passiva: '«Nada de especial, só vinha... ver se estava tudo bem com a nota.»',
      'passivo-agressiva': '«Vinha agradecer as duas palavras de comentário à minha nota.»'
    },
    pista: 'Bates à porta. O professor Vidal levanta os olhos.'
  },
  antes: [
    {
      id: 'j1',
      atitude: 'justifica',
      fala: 'A nota final tem uma componente individual. No seu caso, essa componente pesou.',
      pista: {
        erro: 'O professor Vidal abre a folha de cálculo e franze a testa.',
        criterio: 'O professor Vidal abre o repositório do projeto sem hesitar.'
      },
      respostas: {
        assertiva: '«Não sabia que tinha pesado tanto. Pode mostrar-me como foi calculada?»',
        agressiva: '«Componente individual? Inventou isso agora?»',
        passiva: '«Ok. Se pesou, pesou.»',
        'passivo-agressiva': '«Que bela surpresa, descobrir isso na pauta.»'
      },
      adereco: 'portatil'
    },
    {
      id: 'j2',
      atitude: 'justifica',
      fala: 'Foram muitos projetos para avaliar. É natural que o comentário tenha ficado curto.',
      pista: {
        erro: 'O professor Vidal volta atrás na folha e compara duas linhas.',
        criterio: 'O professor Vidal aponta para uma pilha de relatórios já corrigidos.'
      },
      respostas: {
        assertiva: '«Compreendo. Com um comentário tão curto, não consigo perceber o que falhou. Pode explicar-me agora?»',
        agressiva: '«Se não tem tempo para avaliar, não avalie.»',
        passiva: '«Claro, claro. Não quero incomodar.»',
        'passivo-agressiva': '«Duas palavras já é um luxo, então.»'
      }
    },
    {
      id: 'd1',
      atitude: 'defende',
      fala: 'As notas não foram dadas ao acaso. Se é para pôr em causa o meu trabalho, a conversa acaba já.',
      pista: {
        erro: 'O professor Vidal tira os óculos e tapa a folha com a mão.',
        criterio: 'O professor Vidal tira os óculos e olha-te de frente.'
      },
      respostas: {
        assertiva: '«Não estou a pôr em causa o seu trabalho. Quero perceber em que é que a minha nota se baseou.»',
        agressiva: '«Se não foram ao acaso, foram mal dadas.»',
        passiva: '«Não, professor, desculpe. Não era isso.»',
        'passivo-agressiva': '«Longe de mim. O professor lá sabe.»'
      }
    },
    {
      id: 'd2',
      atitude: 'defende',
      fala: 'Se não concorda, tem o processo de revisão. Está no regulamento.',
      pista: {
        erro: 'O professor Vidal levanta-se, mas não tira os olhos da folha.',
        criterio: 'O professor Vidal levanta-se.'
      },
      respostas: {
        assertiva: '«Uso esse processo, se for preciso. Mas preferia perceber primeiro consigo o que aconteceu.»',
        agressiva: '«Vou usar, sim. E vou dizer que nem me quis ouvir.»',
        passiva: '«Não, não vale a pena chegar a tanto.»',
        'passivo-agressiva': '«Que atencioso da sua parte.»'
      }
    },
    {
      id: 'x1',
      atitude: 'desliga',
      fala: 'Está tudo lançado no Moodle. Mais alguma coisa?',
      pista: {
        erro: 'O professor Vidal fala contigo e olha para duas grelhas lado a lado.',
        criterio: 'O professor Vidal continua a corrigir.'
      },
      respostas: {
        assertiva: '«Sim. No Moodle só estão duas palavras. Preciso de cinco minutos para perceber a minha nota.»',
        agressiva: '«Há, sim. A minha nota é um disparate e ninguém me responde.»',
        passiva: '«Acho que não... era só a nota.»',
        'passivo-agressiva': '«Não, o Moodle explica tudo lindamente.»'
      }
    },
    {
      id: 'x2',
      atitude: 'desliga',
      fala: 'Agora não tenho muito tempo. Os critérios estão na ficha da unidade curricular.',
      pista: {
        erro: 'O professor Vidal olha para o número na tua pauta e hesita.',
        criterio: 'O professor Vidal olha para o relógio.'
      },
      respostas: {
        assertiva: '«Vou ler a ficha. Se agora não dá, diga-me a que horas posso voltar hoje, para vermos isto com calma.»',
        agressiva: '«Para chumbar pessoas já teve tempo.»',
        passiva: '«Está bem, eu leio a ficha.»',
        'passivo-agressiva': '«Claro, eu é que devia ter adivinhado.»'
      }
    }
  ],
  revelacao: {
    erro: {
      id: 'r',
      atitude: 'abre',
      fala: 'Espere. Troquei a sua grelha com a de outro grupo. A sua nota é 13,8. Peço desculpa, corrijo hoje.',
      pista: 'O professor Vidal compara duas folhas e fica em silêncio.',
      respostas: {
        assertiva: '«Agradeço que tenha visto isto comigo. Pode avisar-me quando a nota estiver corrigida?»',
        agressiva: '«Um erro destes? Quase perdi o ano por sua causa!»',
        passiva: '«Não faz mal, professor. Acontece.»',
        'passivo-agressiva': '«Ainda bem que vim cá fazer a revisão por si.»'
      },
      expr: 'vergonha',
      adereco: 'portatil'
    },
    criterio: {
      id: 'r',
      atitude: 'abre',
      fala: 'Veja: seis commits em cento e quarenta, e nenhuma presença nas duas últimas reuniões de playtest. A componente individual existe para isto.',
      pista: 'O professor Vidal vira o ecrã para ti.',
      respostas: {
        assertiva: '«Não tinha noção disto. Fiz o design de níveis fora do repositório. Isso conta de alguma forma?»',
        agressiva: '«Contar commits é uma forma absurda de avaliar.»',
        passiva: '«Pronto. Está bem.»',
        'passivo-agressiva': '«Da próxima vez faço um commit por cada vírgula.»'
      },
      adereco: 'portatil'
    }
  },
  depois: [
    {
      id: 'ba1',
      atitude: 'abre',
      fala: {
        erro: 'Vou também rever as grelhas dos outros grupos, para não haver mais trocas.',
        criterio: 'Se tiver o design de níveis documentado, posso olhar para ele antes do recurso.'
      },
      pista: 'O professor Vidal toma nota num papel.',
      respostas: {
        erro: {
          assertiva: '«Parece-me bem. Pode confirmar-me por email quando a minha nota mudar?»',
          agressiva: '«É o mínimo, depois disto.»',
          passiva: '«Não era preciso tanto trabalho por minha causa.»',
          'passivo-agressiva': '«Boa ideia, rever as coisas antes de as publicar.»'
        },
        criterio: {
          assertiva: '«Tenho os ficheiros com datas. Posso enviar-lhos até sexta?»',
          agressiva: '«Agora já quer ver? Devia ter visto antes.»',
          passiva: '«Não sei se vale a pena, deixe estar.»',
          'passivo-agressiva': '«Que honra, alguém olhar para o meu trabalho.»'
        }
      }
    },
    {
      id: 'ba2',
      atitude: 'abre',
      fala: 'Fez bem em vir perguntar. Prefiro isso a uma queixa.',
      pista: 'O professor Vidal volta a pôr os óculos.',
      respostas: {
        assertiva: '«Também prefiro falar. Da próxima vez, um comentário mais completo ajudava-me a perceber a nota.»',
        agressiva: '«A queixa ainda a posso fazer.»',
        passiva: '«Desculpe ter incomodado.»',
        'passivo-agressiva': '«Sim, assim fica tudo mais discreto.»'
      }
    },
    {
      id: 'bj1',
      atitude: 'justifica',
      fala: 'Com tantos alunos, nem sempre consigo dar a atenção que queria.',
      pista: 'O professor Vidal suspira.',
      respostas: {
        assertiva: '«Compreendo. Mesmo assim, esta nota decide o meu ano, e preciso de saber qual é o passo seguinte.»',
        agressiva: '«Os outros alunos não são problema meu.»',
        passiva: '«Claro, eu compreendo. Não se preocupe.»',
        'passivo-agressiva': '«Pois, somos tantos que nem se nota quem chumba.»'
      }
    },
    {
      id: 'bd1',
      atitude: 'defende',
      fala: 'Já lhe expliquei o que havia para explicar. O que quer mais?',
      pista: 'O professor Vidal cruza os braços.',
      respostas: {
        assertiva: '«Agradeço a explicação. Falta-me saber o que fica decidido, e até quando.»',
        agressiva: '«Quero que assuma a responsabilidade!»',
        passiva: '«Nada, professor. Está bem assim.»',
        'passivo-agressiva': '«Eu? Nem me atrevo a querer nada.»'
      }
    },
    {
      id: 'bd2',
      atitude: 'defende',
      fala: 'Cuidado com a forma como fala comigo.',
      pista: 'O professor Vidal pousa a caneta com força.',
      respostas: {
        assertiva: '«Não lhe quero faltar ao respeito. Quero só deixar isto esclarecido.»',
        agressiva: '«Cuidado porquê? Vai baixar-me a nota?»',
        passiva: '«Peço desculpa, professor.»',
        'passivo-agressiva': '«Com certeza, senhor professor.»'
      }
    },
    {
      id: 'bx1',
      atitude: 'desliga',
      fala: 'Muito bem. Se é tudo, tenho outros alunos à espera.',
      pista: 'O professor Vidal olha para a porta.',
      respostas: {
        assertiva: '«Falta uma coisa, e é rápida: pode escrever-me por email o que ficou combinado?»',
        agressiva: '«Os outros que esperem. Eu também esperei.»',
        passiva: '«É tudo, sim.»',
        'passivo-agressiva': '«Não lhe quero roubar nem mais um segundo.»'
      }
    }
  ],
  fecho: {
    abre: 'Fica combinado. Ainda hoje lhe envio um email com isto por escrito.',
    justifica: 'Vou ver o que é possível. Não lhe garanto nada.',
    defende: 'Esta conversa termina aqui. Faça favor de sair.',
    desliga: 'Já tomei nota. Bom dia.',
    cedeu: 'Muito bem. Então, bom dia.'
  },
  fins: {
    acordo: {
      titulo: {
        erro: 'A nota foi corrigida',
        criterio: 'A nota ficou, e percebeste porquê'
      },
      hora: '11:40',
      texto: {
        erro: 'Nessa tarde, a nota no Moodle passa para 13,8. O professor Vidal envia um email ao grupo a pedir desculpa pelo erro nas grelhas.',
        criterio: 'A nota fica. Sais do gabinete com um plano para a época de recurso e com a indicação de que o design de níveis conta, se estiver documentado.'
      }
    },
    firme: {
      titulo: 'O professor não quis continuar',
      hora: '11:40',
      ausente: true,
      texto: 'Sais do gabinete sem nada combinado. Nessa tarde escreves um email com o que foi dito e com o teu pedido, e segues o processo de revisão com tudo registado.',
      textoSabe: {
        erro: 'Sais do gabinete sem uma data marcada. Nessa tarde escreves um email a confirmar o que ele te disse: a grelha trocada, os 13,8 e a correção prometida. Fica tudo registado.',
        criterio: 'Sais do gabinete sem nada combinado. Nessa tarde envias por email os ficheiros do design de níveis e perguntas, por escrito, o que conta para o recurso.'
      }
    },
    frio: {
      titulo: 'Tratado por email',
      hora: '11:40',
      ausente: true,
      texto: 'O professor Vidal responde-te por email, em duas linhas. Passa a tratar-te com uma cortesia fria, e no ano seguinte recusa orientar o teu projeto.',
      textoSabe: {
        erro: 'A nota é corrigida nessa tarde, sem mais explicações. O professor Vidal passa a tratar-te com uma cortesia fria, e no ano seguinte recusa orientar o teu projeto.',
        criterio: 'A nota fica, e o recurso fica por combinar. O professor Vidal passa a tratar-te com uma cortesia fria, e no ano seguinte recusa orientar o teu projeto.'
      }
    },
    cedeu: {
      titulo: 'Nessa noite',
      hora: '23:30',
      ausente: true,
      texto: 'Nessa noite abres o Moodle três vezes. O 9,4 continua lá. Continuas sem saber porquê, e o horário de atendimento já passou.',
      textoSabe: {
        erro: 'Nessa noite abres o Moodle três vezes. A correção ainda não está lá. Não ficou nada combinado por escrito, e vais ter de voltar ao gabinete.',
        criterio: 'Nessa noite abres o Moodle três vezes. O 9,4 continua lá. Sabes de onde vem, mas o que fazer na época de recurso ficou por combinar.'
      }
    },
    rutura: {
      titulo: 'A porta fechou-se',
      hora: '11:40',
      ausente: true,
      texto: 'O professor Vidal pede-te que saias. Nessa noite escreves uma queixa ao conselho pedagógico. O processo demora dois meses.',
      textoSabe: {
        erro: 'O professor Vidal pede-te que saias. A nota acaba por ser corrigida, uma semana depois, e nunca mais falam disso.',
        criterio: 'O professor Vidal pede-te que saias. Nessa noite escreves uma queixa ao conselho pedagógico. O processo demora dois meses e confirma a nota.'
      }
    }
  }
};
