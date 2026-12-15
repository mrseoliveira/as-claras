// Cenário 1: a véspera da entrega.
//
// A conversa não é uma árvore. O outro responde com uma atitude sorteada (o teu tom muda as
// probabilidades, ver js/motor.js) e a fala sai de um conjunto, sem repetir:
//   antes      falas enquanto não se sabe o que se passa (cada uma tem de servir depois de qualquer resposta)
//   revelacao  o que se passa, conforme a verdade sorteada
//   depois     falas depois de se saber
// Cada fala tem uma resposta por postura. "pista" é a linguagem corporal: não aparece a quem acabou
// de responder com agressividade, e volta no fim em «O que te escapou».
// Qualquer campo pode ser um texto ou um objeto com um texto por verdade.
window.CENARIOS = window.CENARIOS || {};

window.CENARIOS.grupo = {
  id: 'grupo',
  numero: 1,
  titulo: 'A véspera da entrega',
  resumo: 'Um colega de grupo que não fez a parte dele.',
  outro: 'Tomás',
  pronome: 'ele',
  artigos: {
    o: 'o',
    ao: 'ao',
    do: 'do',
    no: 'no'
  },
  cena: {
    local: 'sala',
    outro: {
      pele: '#b9784f',
      camisola: '#6bd475',
      cabelo: '#3b2314',
      cabeloTipo: 'curto'
    },
    aderecos: {
      eu: 'portatil',
      outro: 'caneca'
    }
  },
  verdades: ['trabalho', 'desinteresse'],
  descricaoVerdade: {
    trabalho: 'o Tomás tinha começado a trabalhar à noite num restaurante',
    desinteresse: 'o Tomás tinha perdido o interesse pelo projeto'
  },
  introducao: 'Projeto de grupo de Desenvolvimento de Jogos. A entrega é amanhã às 9h. O Tomás ficou com a secção dos testes com jogadores.',
  gatilhos: {
    'injustiça': 'O primeiro gatilho da tua raiva foi a sensação de injustiça: fizeste a tua parte e ele não. É um dos gatilhos de raiva mais fortes, porque junta um prejuízo a alguém que podia ter agido de outra forma.',
    'ameaça': 'O primeiro gatilho da tua raiva foi a ameaça à tua nota. Aqui a raiva vem misturada com medo, e o medo tende a procurar um culpado depressa.',
    desrespeito: 'O primeiro gatilho da tua raiva foi o desrespeito: ele nem avisou. A raiva, neste caso, é sobre não ter sido tido em conta.',
    curiosidade: 'Começaste por te perguntar o que teria acontecido, sem concluir logo porquê.',
    evitamento: 'Começaste por afastar o problema. A raiva inicial foi baixa, mas o problema ficou por falar.'
  },
  exprJustifica: {
    trabalho: 'vergonha',
    desinteresse: 'indiferente'
  },
  horas: ['23:12', '23:15', '23:20', '23:26', '23:33'],
  inicio: {
    hora: '23:10',
    exprEu: 'preocupado',
    narracao: 'Faltam dez horas para a entrega. No documento partilhado, a secção do Tomás está em branco. Ninguém avisou.',
    pergunta: 'O que se passa contigo neste momento?',
    nota: 'Não há resposta certa. A opção mais próxima do que costuma acontecer contigo.',
    opcoes: [
      {
        texto: 'Não é justo. Eu fiz a minha parte e ele não fez a dele.',
        lente: 'injustiça'
      },
      {
        texto: 'Vou chumbar por causa dele. O ano todo em risco por uma secção.',
        lente: 'ameaça'
      },
      {
        texto: 'Nem se deu ao trabalho de avisar.',
        lente: 'desrespeito'
      },
      {
        texto: 'O que terá acontecido? Será que ainda vai preencher?',
        lente: 'curiosidade'
      },
      {
        texto: 'Prefiro fazer eu do que estar neste stress.',
        lente: 'evitamento'
      }
    ],
    ausente: true
  },
  abertura: {
    id: 'abertura',
    fala: 'Olá!',
    respostas: {
      assertiva: '«Olá. Estive a ver o documento e a parte dos testes ainda não está lá. O que se passou?»',
      agressiva: '«Só agora? A tua parte está vazia!»',
      passiva: '«Olá.»',
      'passivo-agressiva': '«Olá. Que bom ver-te por cá, a dez horas da entrega.»'
    },
    pista: 'O Tomás entra na sala de estudo.'
  },
  antes: [
    {
      id: 'j1',
      atitude: 'justifica',
      fala: 'Pois... a minha parte. Não consegui. Tive umas semanas complicadas.',
      pista: {
        trabalho: 'O Tomás hesita e olha para o chão.',
        desinteresse: 'O Tomás encolhe os ombros e olha de relance para o telemóvel.'
      },
      respostas: {
        assertiva: '«Complicadas como? Não precisas de contar tudo, mas ajudava perceber.»',
        agressiva: '«Toda a gente tem semanas complicadas. A entrega é amanhã.»',
        passiva: '«Ok, não faz mal.»',
        'passivo-agressiva': '«Semanas complicadas. Claro.»'
      }
    },
    {
      id: 'j2',
      atitude: 'justifica',
      fala: 'Eu ia fazer isto no fim de semana, mas depois meteram-se outras coisas. Nem dei pelo tempo passar.',
      pista: {
        trabalho: 'O Tomás esfrega os olhos. Tem olheiras.',
        desinteresse: 'O Tomás fala depressa, sem olhar para ti.'
      },
      respostas: {
        assertiva: '«Que outras coisas? Preciso de saber com o que posso contar esta noite.»',
        agressiva: '«Outras coisas? O grupo inteiro à espera e tu com outras coisas.»',
        passiva: '«Pois, acontece.»',
        'passivo-agressiva': '«Imagino. Deve ter sido um fim de semana em grande.»'
      }
    },
    {
      id: 'd1',
      atitude: 'defende',
      fala: 'Já sei que a minha parte está em branco. Não preciso que me venham cobrar às onze da noite.',
      pista: {
        trabalho: 'O Tomás cruza os braços. Da mochila aberta sai a manga de uma farda.',
        desinteresse: 'O Tomás cruza os braços e olha para a porta.'
      },
      respostas: {
        assertiva: '«Não te quero cobrar nada. Quero perceber o que aconteceu, porque isto afeta a nota de todos.»',
        agressiva: '«Se tivesses feito a tua parte, ninguém te cobrava nada.»',
        passiva: '«Tens razão, desculpa. Não é boa altura.»',
        'passivo-agressiva': '«Pronto, não se pode dizer nada.»'
      }
    },
    {
      id: 'd2',
      atitude: 'defende',
      fala: 'Achas que és a única pessoa com problemas? Não sabes nada da minha vida.',
      pista: {
        trabalho: 'A voz do Tomás treme no fim da frase.',
        desinteresse: 'O Tomás levanta a voz e afasta a cadeira.'
      },
      respostas: {
        assertiva: '«Tens razão, não sei. Conta-me o que se passa.»',
        agressiva: '«A tua vida não é problema meu. A tua parte é.»',
        passiva: '(Baixas os olhos e não respondes.)',
        'passivo-agressiva': '«Pois, os meus problemas é que nunca contam.»'
      }
    },
    {
      id: 'x1',
      atitude: 'desliga',
      fala: 'Vi as mensagens do grupo. Não me apetece falar disso agora.',
      pista: {
        trabalho: 'O Tomás deixa-se cair na cadeira, exausto.',
        desinteresse: 'O Tomás põe um auricular.'
      },
      respostas: {
        assertiva: '«Percebo que não te apeteça. Mas a entrega é às nove, e preciso de falar disto contigo esta noite.»',
        agressiva: '«Não te apetece? Também não me apetecia chumbar por tua causa.»',
        passiva: '«Está bem, falamos depois.»',
        'passivo-agressiva': '«Claro, quando te apetecer. Temos imenso tempo.»'
      }
    },
    {
      id: 'x2',
      atitude: 'desliga',
      fala: 'Esquece. Não vale a pena explicar.',
      pista: {
        trabalho: 'O Tomás começa a dizer outra coisa e cala-se.',
        desinteresse: 'O Tomás responde a uma mensagem no telemóvel.'
      },
      respostas: {
        assertiva: '«Para mim vale a pena. Se agora for demais, paramos dez minutos e voltamos a isto.»',
        agressiva: '«Não explicas porque não tens explicação.»',
        passiva: '«Ok, não insisto.»',
        'passivo-agressiva': '«Esquece tu. Eu já me habituei.»'
      }
    }
  ],
  revelacao: {
    trabalho: {
      id: 'r',
      atitude: 'abre',
      fala: 'Comecei a trabalhar num restaurante, três noites por semana. A renda subiu e teve de ser. Não disse nada porque não queria que pensassem que me estava a baldar.',
      pista: 'O Tomás senta-se e respira fundo.',
      respostas: {
        assertiva: '«Ainda bem que me contaste. Se tivesses dito mais cedo, o grupo ajustava as tarefas. O que consegues fazer esta noite?»',
        agressiva: '«E só dizes isso agora? Deixaste o grupo todo pendurado.»',
        passiva: '«Não faz mal, vai descansar. Eu escrevo a tua parte.»',
        'passivo-agressiva': '«Pois, eu também tenho uma vida e a minha parte está feita.»'
      },
      expr: 'triste'
    },
    desinteresse: {
      id: 'r',
      atitude: 'abre',
      fala: 'Sinceramente? Perdi a vontade. O projeto não me diz nada, e achei que vocês faziam isto melhor do que eu.',
      pista: 'O Tomás encosta-se na cadeira e olha para ti.',
      respostas: {
        assertiva: '«Prefiro que me digas a verdade. Mas isto deixa o grupo pendurado. O que precisas para pegar nisto esta noite?»',
        agressiva: '«Perdeste a vontade, e nós que nos desenrascássemos, é isso?»',
        passiva: '«Pronto, eu faço. Não te preocupes.»',
        'passivo-agressiva': '«Que sorte a tua, poderes perder a vontade.»'
      }
    }
  },
  depois: [
    {
      id: 'ba1',
      atitude: 'abre',
      fala: 'Tenho as gravações dos testes, só não escrevi. Se me ajudares a organizar, escrevo até às três.',
      pista: 'O Tomás abre o portátil.',
      respostas: {
        assertiva: '«Combinado. Eu faço a estrutura, tu escreves, e às duas vemos juntos como está.»',
        agressiva: '«Até às três? Até estar feito.»',
        passiva: '«Deixa estar, manda-me as gravações que eu escrevo.»',
        'passivo-agressiva': '«Olha, afinal sempre havia gravações.»'
      },
      adereco: 'portatil'
    },
    {
      id: 'ba2',
      atitude: 'abre',
      fala: 'Devia ter avisado o grupo. Desculpa. Da próxima vez digo logo.',
      pista: 'O Tomás olha para ti.',
      respostas: {
        assertiva: '«Ainda bem que dizes isso. Se voltar a acontecer, avisa-me com uns dias. E hoje, o que consegues escrever?»',
        agressiva: '«Desculpas não escrevem relatórios.»',
        passiva: '«Não tens de pedir desculpa, não foi nada.»',
        'passivo-agressiva': '«Da próxima vez. Vou apontar.»'
      }
    },
    {
      id: 'bj1',
      atitude: 'justifica',
      fala: 'Eu queria ajudar, mas a esta hora já não sei se consigo escrever alguma coisa de jeito.',
      pista: 'O Tomás boceja.',
      respostas: {
        assertiva: '«Não precisa de estar perfeito, precisa de estar escrito. Que parte consegues fazer já?»',
        agressiva: '«Tivesses pensado nisso há duas semanas.»',
        passiva: '«Então vai dormir, eu trato disso.»',
        'passivo-agressiva': '«Não te canses, por favor.»'
      }
    },
    {
      id: 'bd1',
      atitude: 'defende',
      fala: 'Já te expliquei o que se passa. O que é que queres mais de mim?',
      pista: 'O Tomás fecha o caderno com força.',
      respostas: {
        assertiva: '«Ouvi o que me contaste. O que te peço é a secção escrita até às nove, e ajudo-te a organizá-la.»',
        agressiva: '«Quero que faças aquilo a que te comprometeste!»',
        passiva: '«Nada, nada. Deixa.»',
        'passivo-agressiva': '«De ti? Já não espero nada.»'
      }
    },
    {
      id: 'bd2',
      atitude: 'defende',
      fala: 'Falas como se nunca tivesses falhado nada.',
      pista: 'O Tomás aperta os lábios.',
      respostas: {
        assertiva: '«Também já falhei prazos. Neste, preciso que a tua parte fique feita.»',
        agressiva: '«Nunca falhei desta maneira.»',
        passiva: '«Se calhar estou a exagerar, desculpa.»',
        'passivo-agressiva': '«Tens razão, o problema devo ser eu.»'
      }
    },
    {
      id: 'bx1',
      atitude: 'desliga',
      fala: 'Faz como quiseres. Por mim, entrega-se assim.',
      pista: 'O Tomás começa a arrumar as canetas.',
      respostas: {
        assertiva: '«Assim não quero entregar. Se não conseguirmos resolver isto esta noite, vou ter de avisar o professor.»',
        agressiva: '«Então sai do grupo, que não fazes falta.»',
        passiva: '«Está bem, eu vejo o que consigo fazer.»',
        'passivo-agressiva': '«Ótimo. É esse o espírito de equipa.»'
      }
    }
  ],
  fecho: {
    abre: 'Está bem. Vamos a isto. Só saio daqui com a minha parte escrita.',
    justifica: 'Logo vejo o que consigo fazer. Não prometo nada.',
    defende: 'Estou farto disto. Faz tu, então.',
    desliga: 'Faz como entenderes. Eu vou andando.',
    cedeu: 'A sério? Fixe. Então até amanhã!'
  },
  fins: {
    acordo: {
      titulo: 'Entregue, com o Tomás do teu lado',
      hora: '02:40',
      texto: {
        trabalho: 'Às 2h40 a secção está escrita, e o grupo entrega às 8h55. Na semana seguinte, o Tomás conta aos outros os turnos no restaurante, e as tarefas são redistribuídas à volta das noites dele.',
        desinteresse: 'O Tomás acaba a secção às 2h40. Não está brilhante, mas está lá. Na reunião seguinte, o grupo fala do que cada pessoa quer tirar do projeto, e ele fica com a programação, a parte que lhe interessa.'
      }
    },
    firme: {
      titulo: 'O Tomás não quis resolver',
      hora: '23:40',
      ausente: true,
      texto: 'O Tomás vai-se embora sem se comprometer. Escreves ao grupo a explicar em que ponto está a secção. De manhã entregam o que há, com uma nota ao professor sobre a parte em falta.'
    },
    frio: {
      titulo: 'Entregue, mas mais longe',
      hora: '04:00',
      ausente: true,
      texto: 'O Tomás envia meia secção às quatro da manhã, sem uma palavra. O projeto é entregue a horas. Nas semanas seguintes, ele responde às mensagens do grupo com uma palavra de cada vez.'
    },
    cedeu: {
      titulo: 'Três da manhã',
      hora: '03:00',
      ausente: true,
      texto: 'São três da manhã e estás a escrever a parte do Tomás, a partir de notas soltas. O telemóvel acende: «Salvaste-me a vida!» Ele vai dormir descansado. A irritação ficou contigo, e o grupo não sabe de nada.'
    },
    rutura: {
      titulo: 'A porta bateu',
      hora: '23:40',
      ausente: true,
      texto: 'O Tomás pega na mochila e a porta bate. Escreves a parte dele até às quatro. No dia seguinte, sentam-se em mesas diferentes.'
    }
  }
};
