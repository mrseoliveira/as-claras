// Cenário 2: o portefólio. Discordância de valores com uma amiga, sem solução.
// Esquema igual ao do cenário 1 (ver comentário em cenario-01.js).
window.CENARIOS = window.CENARIOS || {};

window.CENARIOS.amiga = {
  id: 'amiga',
  numero: 2,
  titulo: 'O portefólio',
  resumo: 'Uma amiga, a mesma vaga, e uma discordância que não se resolve.',
  outro: 'Inês',
  pronome: 'ela',
  artigos: {
    o: 'a',
    ao: 'à',
    do: 'da',
    no: 'na'
  },
  cena: {
    local: 'cafe',
    outro: {
      pele: '#e8b894',
      camisola: '#b48cf2',
      cabelo: '#6b2e1f',
      cabeloTipo: 'comprido'
    },
    aderecos: {
      eu: 'chavena',
      outro: 'portatil'
    }
  },
  verdades: ['medo', 'conviccao'],
  descricaoVerdade: {
    medo: 'a Inês usou IA por medo de não arranjar emprego, sabendo que muitos colegas fazem o mesmo',
    conviccao: 'a Inês acreditava sinceramente que a IA é uma ferramenta como outra qualquer'
  },
  introducao: 'Estás num café com a Inês, amiga desde o primeiro ano. As candidaturas ao estágio de concept art no mesmo estúdio de jogos fecham amanhã, e concorrem as duas pessoas à mesma vaga.',
  gatilhos: {
    'injustiça': 'O primeiro gatilho da tua raiva foi a injustiça para com os artistas cujo trabalho treinou a IA. É uma raiva por valores, e costuma ser das mais difíceis de largar.',
    'ameaça': 'O primeiro gatilho da tua raiva foi a ameaça à tua candidatura. Quando há algo teu em jogo, a discordância de valores mistura-se com medo.',
    desrespeito: 'O primeiro gatilho da tua raiva foi sentires o teu esforço desvalorizado.',
    curiosidade: 'Começaste por separar a discordância da vontade de perceber.',
    evitamento: 'Começaste por esconder a discordância. A raiva inicial foi baixa, mas a tua opinião ficou por dizer.'
  },
  exprJustifica: {
    medo: 'vergonha',
    conviccao: 'calmo'
  },
  horas: ['17:41', '17:44', '17:48', '17:53', '17:59'],
  inicio: {
    hora: '17:40',
    exprEu: 'preocupado',
    narracao: 'A Inês vira o portátil para ti. O portefólio dela tem vinte ilustrações novas, feitas numa semana. Reconheces o estilo: são imagens geradas por IA, com pequenos retoques.',
    pergunta: 'O que se passa contigo neste momento?',
    nota: 'Não há resposta certa. A opção mais próxima do que costuma acontecer contigo.',
    opcoes: [
      {
        texto: 'Isto é trabalho de artistas a quem ninguém pediu autorização.',
        lente: 'injustiça'
      },
      {
        texto: 'Vai ficar com a vaga que era para quem desenha.',
        lente: 'ameaça'
      },
      {
        texto: 'Levei meses a fazer o meu. Isto desvaloriza quem trabalha.',
        lente: 'desrespeito'
      },
      {
        texto: 'Não concordo com isto. Mas quero perceber porque é que ela o fez.',
        lente: 'curiosidade'
      },
      {
        texto: 'Não é nada comigo. Digo que está bonito.',
        lente: 'evitamento'
      }
    ]
  },
  abertura: {
    id: 'abertura',
    fala: 'Então? Ficou bom, não ficou? Finalmente tenho um portefólio a sério.',
    respostas: {
      assertiva: '«Prefiro dizer-te já: não concordo com usar IA assim. Mas quero perceber porque escolheste isto.»',
      agressiva: '«Bom? Isto nem é teu, Inês.»',
      passiva: '«Ficou... sim, ficou bom.»',
      'passivo-agressiva': '«Vinte ilustrações numa semana. Que produtividade.»'
    }
  },
  antes: [
    {
      id: 'j1',
      atitude: 'justifica',
      fala: 'Eu sei que usei IA. Mas os estúdios pedem portefólios enormes e eu não tenho meses.',
      pista: {
        medo: 'A Inês suspira e mexe no canto do portátil.',
        conviccao: 'A Inês endireita-se na cadeira e fala com calma.'
      },
      respostas: {
        assertiva: '«Percebo a pressão do tempo. Para mim, isto usa trabalho de artistas sem autorização. Como é que vês isso?»',
        agressiva: '«Não ter tempo não é desculpa para usar trabalho alheio.»',
        passiva: '«Pois, se calhar tens razão.»',
        'passivo-agressiva': '«Pois, eu é que perdi meses a desenhar à mão.»'
      }
    },
    {
      id: 'j2',
      atitude: 'justifica',
      fala: 'Toda a gente da turma usou qualquer coisa. Não fui a única.',
      pista: {
        medo: 'A Inês desvia o olhar.',
        conviccao: 'A Inês encolhe os ombros, sem desviar o olhar.'
      },
      respostas: {
        assertiva: '«Mesmo que todos usem, eu não concordo. Mas quero perceber a tua escolha, não a dos outros.»',
        agressiva: '«Toda a gente rouba, então está tudo bem?»',
        passiva: '«É verdade, hoje é assim.»',
        'passivo-agressiva': '«Ah, se toda a gente usa, está resolvido.»'
      }
    },
    {
      id: 'd1',
      atitude: 'defende',
      fala: 'Estás a olhar para mim como se eu fosse uma fraude. Tu é que vives noutro século.',
      pista: {
        medo: 'A Inês fecha o portátil com força. Tem os olhos brilhantes.',
        conviccao: 'A Inês fecha o portátil com força.'
      },
      respostas: {
        assertiva: '«Não acho que sejas uma fraude. Discordo desta escolha. São coisas diferentes.»',
        agressiva: '«Se a carapuça serve, enfia-a.»',
        passiva: '«Não, não. Desculpa, não queria dizer nada.»',
        'passivo-agressiva': '«Deve ser isso, parei no século passado.»'
      }
    },
    {
      id: 'd2',
      atitude: 'defende',
      fala: 'Sabes qual é o teu problema? Tens medo que eu fique com a vaga.',
      pista: {
        medo: 'Ao dizer «medo», a voz da Inês falha.',
        conviccao: 'A Inês inclina-se para a frente.'
      },
      respostas: {
        assertiva: '«Também tenho medo de ficar sem a vaga, é verdade. Mas não é por isso que discordo.»',
        agressiva: '«Com um portefólio feito por uma máquina? Não tenho medo nenhum.»',
        passiva: '«Não vamos por aí, por favor. Está tudo bem.»',
        'passivo-agressiva': '«Pois, deve ser isso.»'
      }
    },
    {
      id: 'x1',
      atitude: 'desliga',
      fala: 'Deixa lá. Já percebi que não gostas.',
      pista: {
        medo: 'A Inês roda o anel no dedo, sem parar.',
        conviccao: 'A Inês volta a olhar para o ecrã.'
      },
      respostas: {
        assertiva: '«Não gosto do método, e prefiro dizer-to a ti. Quero ouvir o teu lado.»',
        agressiva: '«Não é não gostar. É uma vergonha.»',
        passiva: '«Não, gosto, gosto.»',
        'passivo-agressiva': '«Eu? Adoro. Nota-se logo o esforço.»'
      }
    },
    {
      id: 'x2',
      atitude: 'desliga',
      fala: 'Não me apetece justificar-me a ti.',
      pista: {
        medo: 'A Inês lê uma mensagem do banco e vira o telemóvel ao contrário.',
        conviccao: 'A Inês faz sinal ao empregado para pedir a conta.'
      },
      respostas: {
        assertiva: '«Não tens de te justificar. Se precisares de um minuto, eu espero. Mas isto é importante para mim.»',
        agressiva: '«Não te justificas porque sabes que é batota.»',
        passiva: '«Está bem, não falamos mais nisso.»',
        'passivo-agressiva': '«Claro. Quem sou eu para perguntar.»'
      }
    }
  ],
  revelacao: {
    medo: {
      id: 'r',
      atitude: 'abre',
      fala: 'Tenho um empréstimo para pagar e nenhuma entrevista marcada. Eu não queria usar IA, mas tive medo de ficar para trás.',
      pista: 'A Inês fala mais baixo.',
      respostas: {
        assertiva: '«Não sabia do empréstimo. Continuo a discordar, mas agora percebo melhor. Posso ajudar-te com alguma coisa?»',
        agressiva: '«Ter medo não te dá o direito de fazer batota.»',
        passiva: '«Então fizeste bem. Esquece o que eu acho.»',
        'passivo-agressiva': '«Ao menos arranjaste uma solução rápida.»'
      },
      expr: 'triste'
    },
    conviccao: {
      id: 'r',
      atitude: 'abre',
      fala: 'Sinceramente? Acho que é uma ferramenta, como o Photoshop foi. Escolho, corrijo, componho. Para mim continua a ser trabalho meu.',
      pista: 'A Inês pousa as mãos na mesa.',
      respostas: {
        assertiva: '«Percebo que vejas assim. Para mim não é igual, porque houve artistas que não deram autorização. Podemos discordar nisto?»',
        agressiva: '«Escrever uma frase não é desenhar. Não te enganes.»',
        passiva: '«Visto assim, se calhar quem está mal sou eu.»',
        'passivo-agressiva': '«Claro, escolher também cansa.»'
      }
    }
  },
  depois: [
    {
      id: 'ba1',
      atitude: 'abre',
      fala: {
        medo: 'Não te vou mentir: também me incomoda não ter feito eu os desenhos.',
        conviccao: 'A parte dos artistas que não deram autorização... nisso não tinha pensado muito.'
      },
      pista: 'A Inês abre outra vez o portátil.',
      respostas: {
        assertiva: '«Podias dizer na candidatura quais foram feitas com IA. Para mim, isso já mudava muita coisa.»',
        agressiva: '«Então apaga isso tudo e faz como deve ser.»',
        passiva: '«Não penses nisso, está ótimo assim.»',
        'passivo-agressiva': '«Ainda bem que a consciência acordou hoje.»'
      }
    },
    {
      id: 'ba2',
      atitude: 'abre',
      fala: 'Não quero que isto estrague a nossa amizade.',
      pista: 'A Inês olha para ti.',
      respostas: {
        assertiva: '«Eu também não. Podemos discordar disto e continuar a contar com a amizade.»',
        agressiva: '«Tivesses pensado nisso antes de fazeres batota.»',
        passiva: '«Tens razão, nem devia ter opinião sobre isto.»',
        'passivo-agressiva': '«A amizade fica. O respeito logo se vê.»'
      }
    },
    {
      id: 'bj1',
      atitude: 'justifica',
      fala: 'De qualquer forma, já não tenho tempo para mudar nada. Isto fecha amanhã.',
      pista: 'A Inês olha para as horas.',
      respostas: {
        assertiva: '«A decisão é tua. Só não quero fingir que concordo.»',
        agressiva: '«Tens tempo, não tens é vontade.»',
        passiva: '«Pois, agora já não há nada a fazer. Envia.»',
        'passivo-agressiva': '«Que conveniente.»'
      }
    },
    {
      id: 'bd1',
      atitude: 'defende',
      fala: 'Já te disse porque o fiz. Vais continuar a julgar-me?',
      pista: 'A Inês cruza os braços.',
      respostas: {
        assertiva: '«Não te quero julgar. Quero poder dizer-te que discordo sem que isso seja um ataque a ti.»',
        agressiva: '«Vou, enquanto fizeres batota.»',
        passiva: '«Não, desculpa. Não digo mais nada.»',
        'passivo-agressiva': '«Eu? Longe de mim julgar alguém.»'
      }
    },
    {
      id: 'bd2',
      atitude: 'defende',
      fala: 'E tu, nunca usaste nada que não fosse teu?',
      pista: 'A Inês levanta a voz. Na mesa ao lado, alguém olha.',
      respostas: {
        assertiva: '«Já usei referências, e digo sempre quais são. É essa diferença que me importa.»',
        agressiva: '«Não me compares contigo.»',
        passiva: '«Se calhar usei. Nem devia falar.»',
        'passivo-agressiva': '«Usei, usei. O lápis era emprestado.»'
      }
    },
    {
      id: 'bx1',
      atitude: 'desliga',
      fala: 'Está bem. Ficas com a tua opinião e eu com a minha.',
      pista: 'A Inês guarda o carregador na mala.',
      respostas: {
        assertiva: '«Fico com a minha, sim. Mas não quero que fiquemos mal por causa disto.»',
        agressiva: '«A tua não é opinião, é falta de vergonha.»',
        passiva: '«Sim, sim. Mudamos de assunto.»',
        'passivo-agressiva': '«Perfeito. Boa sorte com o estúdio.»'
      }
    }
  ],
  fecho: {
    abre: 'Não concordamos, e eu aguento isso. Prefiro que mo digas a mim do que nas minhas costas.',
    justifica: 'Não sei. Logo penso nisso.',
    defende: 'Sabes que mais? Fica com a vaga e com a razão.',
    desliga: 'Tenho de ir. Depois falamos.',
    cedeu: 'Vou enviar, então. Ainda bem que ficou tudo bem!'
  },
  fins: {
    acordo: {
      titulo: 'Discordam, e a amizade continua',
      hora: '18:30',
      texto: {
        medo: 'Ficam mais meia hora no café. Não chegam a acordo sobre a IA e enviam as duas candidaturas. Na semana seguinte, é a Inês que te pergunta se a ajudas a refazer duas ilustrações à mão.',
        conviccao: 'Ficam mais meia hora no café. Não chegam a acordo, e ninguém finge que chegou. No sábado seguinte, jantam com a turma, como sempre.'
      }
    },
    firme: {
      titulo: 'A Inês não quis continuar',
      hora: '18:05',
      ausente: true,
      texto: 'A Inês sai do café sem responder ao que disseste. A tua opinião ficou dita. A próxima mensagem pode demorar.'
    },
    frio: {
      titulo: 'A discussão ficou, a Inês não',
      hora: '18:05',
      ausente: true,
      texto: 'A Inês paga o café dela e sai. Nas semanas seguintes, as mensagens dela são curtas. Sabes pelo grupo que ela conseguiu uma entrevista.'
    },
    cedeu: {
      titulo: 'No caminho para casa',
      hora: '19:30',
      ausente: true,
      texto: 'No autocarro, repetes na cabeça tudo o que ficou por dizer. O telemóvel acende: «Enviei! Obrigada por não fazeres disto um problema.» Para ela, o assunto está resolvido. Para ti, não.'
    },
    rutura: {
      titulo: 'A mesa ficou vazia',
      hora: '18:05',
      ausente: true,
      texto: 'A Inês pega no casaco e sai. Deixa de responder às tuas mensagens. A discordância sobre a IA passou a ser uma discordância sobre vocês.'
    }
  }
};
