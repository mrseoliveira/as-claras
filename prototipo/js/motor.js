// Regras do jogo. Não toca no DOM, para poder ser testado em Node.
//
// Partida: primeira reação → abertura → RONDAS vezes (o outro responde, respondes) → fim.
(function (global) {
  const RONDAS = 4;
  const POSTURAS = ['assertiva', 'agressiva', 'passiva', 'passivo-agressiva'];
  const ATITUDES = ['abre', 'justifica', 'defende', 'desliga'];

  // Probabilidade (em %) de cada atitude do outro, conforme o tom da tua última resposta.
  // O tom pesa mas não garante nada. Valores de design, sem estudo por trás.
  const SORTEIO = {
    'assertiva':         { abre: 40, justifica: 30, defende: 20, desliga: 10 },
    'agressiva':         { abre: 10, justifica: 20, defende: 50, desliga: 20 },
    'passiva':           { abre: 10, justifica: 50, defende: 10, desliga: 30 },
    'passivo-agressiva': { abre: 10, justifica: 20, defende: 35, desliga: 35 }
  };

  // A atitude do outro na mesma escala que as tuas respostas, para o quadro do final.
  const POSTURA_DA_ATITUDE = { abre: 'assertiva', justifica: 'passiva', defende: 'agressiva', desliga: 'passivo-agressiva' };
  // Só para a ilustração (js/cena.js): quanta tensão mostra cada cara.
  const TENSA = 3;
  const ALTA = 5;
  const TENSAO_EU = { 'assertiva': 1, 'agressiva': 6, 'passiva': 1, 'passivo-agressiva': 4 };
  const TENSAO_OUTRO = { abre: 1, justifica: 1, defende: 5, desliga: 3 };
  const EXPR = { abre: 'calmo', defende: 'zangado', desliga: 'indiferente' };
  const EXPR_EU = { 'assertiva': 'tenso', 'agressiva': 'zangado', 'passiva': 'preocupado', 'passivo-agressiva': 'indiferente' };
  const EXPR_FIM = { acordo: 'calmo', firme: 'tenso', frio: 'triste', cedeu: 'triste', rutura: 'triste' };
  const banda = (v) => (v < TENSA ? 'calmo' : v < ALTA ? 'tenso' : 'quente');

  // Um campo pode ser um valor ou um objeto com um valor por verdade.
  function porVerdade(e, v) {
    return v && typeof v === 'object' && !Array.isArray(v) && e.verdade in v ? v[e.verdade] : v;
  }

  function novo(cenario, verdade, aleatorio) {
    const rnd = aleatorio || Math.random;
    return {
      cen: cenario,
      rnd,
      verdade: verdade || cenario.verdades[Math.floor(rnd() * cenario.verdades.length)],
      fase: 'reacao',          // reacao | abertura | responder | fim
      primeiraReacao: null,    // { texto, lente }
      abertura: null,          // { texto, postura }
      rondas: [],              // { n, no, atitude, fala, pista, viste, resposta, postura }
      final: null,             // { atitude, fala }
      fim: null,               // { tipo, titulo, texto, hora, ausente }
      sabeNaRonda: null,       // ronda em que se soube o que se passava
      usados: [],
      ordem: null,             // ordem das respostas no ecrã, baralhada em cada fala
      eu: TENSAO_EU.assertiva,
      outro: TENSAO_OUTRO.abre
    };
  }

  const ronda = (e) => e.rondas[e.rondas.length - 1] || null;
  const sabe = (e) => e.sabeNaRonda !== null;

  // A postura da última coisa que disseste.
  function ultimaPostura(e) {
    const dita = e.rondas.filter((r) => r.postura).pop();
    return (dita || e.abertura).postura;
  }

  function falaAtual(e) {
    return e.fase === 'abertura' ? e.cen.abertura : ronda(e).no;
  }

  // O que a ilustração precisa de saber sobre o momento.
  function atual(e) {
    if (e.fase === 'reacao') return e.cen.inicio;
    if (e.fase === 'abertura') return { hora: e.cen.horas[0], expr: 'calmo', exprEu: 'preocupado' };
    if (e.fase === 'fim') {
      return { hora: e.fim.hora, ausente: e.fim.ausente, expr: 'calmo', exprEu: EXPR_FIM[e.fim.tipo], fim: true };
    }
    const r = ronda(e);
    const expr = r.no.expr || (r.atitude === 'justifica' ? porVerdade(e, e.cen.exprJustifica) : EXPR[r.atitude]);
    return { hora: e.cen.horas[r.n], expr, exprEu: EXPR_EU[ultimaPostura(e)], aderecoOutro: r.no.adereco };
  }

  function baralhar(e) {
    const o = POSTURAS.slice();
    for (let i = o.length - 1; i > 0; i--) {
      const j = Math.floor(e.rnd() * (i + 1));
      [o[i], o[j]] = [o[j], o[i]];
    }
    e.ordem = o;
  }

  function respostasDe(e, no) {
    return porVerdade(e, no.respostas);
  }

  // As quatro respostas à fala atual, uma por postura, numa ordem que não denuncia qual é qual.
  function respostas(e) {
    const r = respostasDe(e, falaAtual(e));
    return e.ordem.map((postura) => ({ postura, texto: r[postura] }));
  }

  // Falas ainda disponíveis para uma atitude. A primeira vez que se abre, o outro conta o que se passa.
  function disponiveis(e, atitude) {
    if (!sabe(e) && atitude === 'abre') return [e.cen.revelacao[e.verdade]];
    return (sabe(e) ? e.cen.depois : e.cen.antes).filter((n) => n.atitude === atitude && !e.usados.includes(n.id));
  }

  function sortear(e, postura, possivel) {
    const pesos = ATITUDES.map((a) => [a, possivel(a) ? SORTEIO[postura][a] : 0]);
    let x = e.rnd() * pesos.reduce((s, [, p]) => s + p, 0);
    for (const [a, p] of pesos) {
      x -= p;
      if (p && x < 0) return a;
    }
    return pesos.filter(([, p]) => p).pop()[0];
  }

  function reagir(e, i) {
    const op = e.cen.inicio.opcoes[i];
    e.primeiraReacao = { texto: op.texto, lente: op.lente };
    e.fase = 'abertura';
    baralhar(e);
  }

  function outroResponde(e, postura) {
    const atitude = sortear(e, postura, (a) => disponiveis(e, a).length > 0);
    const no = disponiveis(e, atitude)[0];
    const n = e.rondas.length + 1;
    e.usados.push(no.id);
    if (no.id === 'r') e.sabeNaRonda = n;
    e.rondas.push({
      n, no, atitude,
      fala: porVerdade(e, no.fala),
      pista: porVerdade(e, no.pista),
      viste: postura !== 'agressiva',   // depois de atacar, não reparas na linguagem corporal
      resposta: null, postura: null
    });
    e.outro = TENSAO_OUTRO[atitude];
    e.fase = 'responder';
    baralhar(e);
  }

  function responder(e, postura) {
    const texto = respostasDe(e, falaAtual(e))[postura];
    e.eu = TENSAO_EU[postura];
    if (e.fase === 'abertura') {
      e.abertura = { texto, postura };
      outroResponde(e, postura);
      return;
    }
    Object.assign(ronda(e), { resposta: texto, postura });
    if (e.rondas.length < RONDAS) outroResponde(e, postura);
    else terminar(e, postura);
  }

  function contar(e) {
    const c = { 'assertiva': 0, 'agressiva': 0, 'passiva': 0, 'passivo-agressiva': 0 };
    c[e.abertura.postura] += 1;
    for (const r of e.rondas) if (r.postura) c[r.postura] += 1;
    return c;
  }

  // A postura da maioria das respostas, ou 'mista'.
  function dominante(e) {
    const c = contar(e);
    return POSTURAS.find((p) => c[p] > (RONDAS + 1) / 2) || 'mista';
  }

  function terminar(e, ultima) {
    const dom = dominante(e);
    let tipo;
    if (ultima === 'passiva' || (dom === 'passiva' && ultima !== 'assertiva')) {
      tipo = 'cedeu';
      e.final = { atitude: 'justifica', fala: e.cen.fecho.cedeu };
    } else {
      const atitude = sortear(e, ultima, () => true);
      // Se só agora se abre, é agora que conta o que se passa.
      const conta = atitude === 'abre' && !sabe(e);
      e.final = { atitude, fala: conta ? porVerdade(e, e.cen.revelacao[e.verdade].fala) : e.cen.fecho[atitude] };
      if (conta) e.sabeNaRonda = RONDAS + 1;
      if (atitude === 'abre') tipo = 'acordo';
      else if (dom === 'assertiva') tipo = 'firme';
      else if (atitude === 'defende') tipo = 'rutura';
      else tipo = 'frio';
    }
    const f = e.cen.fins[tipo];
    e.fim = {
      tipo,
      titulo: porVerdade(e, f.titulo),
      texto: porVerdade(e, sabe(e) && f.textoSabe ? f.textoSabe : f.texto),
      hora: f.hora,
      ausente: !!f.ausente
    };
    e.outro = TENSAO_OUTRO[e.final.atitude];
    e.fase = 'fim';
  }

  // A atitude de cada pessoa: uma postura por fala, por ordem da conversa.
  function linhas(e) {
    const eu = [];
    const outro = [];
    if (e.abertura) eu.push({ x: 0, postura: e.abertura.postura });
    for (const r of e.rondas) {
      outro.push({ x: r.n * 2 - 1, postura: POSTURA_DA_ATITUDE[r.atitude] });
      if (r.postura) eu.push({ x: r.n * 2, postura: r.postura });
    }
    if (e.final) outro.push({ x: RONDAS * 2 + 1, postura: POSTURA_DA_ATITUDE[e.final.atitude] });
    return { eu, outro, total: RONDAS * 2 + 2 };
  }

  // O que fica guardado para o perfil e para o registo.
  function resumo(e) {
    return {
      verdade: e.verdade,
      fim: e.fim.tipo,
      posturas: contar(e),
      dominante: dominante(e),
      sabeNaRonda: e.sabeNaRonda,
      atitudeFinal: e.final.atitude,
      gatilho: e.primeiraReacao.lente,
      rondas: e.rondas.map((r) => ({ no: r.no.id, atitude: r.atitude, postura: r.postura, viste: r.viste }))
    };
  }

  const Motor = {
    RONDAS, POSTURAS, SORTEIO, POSTURA_DA_ATITUDE, TENSA, ALTA, banda,
    novo, atual, ronda, sabe, reagir, respostas, responder, contar, dominante, linhas, resumo
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Motor;
  else global.Motor = Motor;
})(typeof window !== 'undefined' ? window : globalThis);
