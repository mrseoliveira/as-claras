(function () {
  const NOME_JOGO = 'Às Claras';   // provisório
  const ORDEM = ['grupo', 'amiga', 'docente'];
  const CHAVE = 'asclaras-resultados-rondas';
  const CHAVE_INTRO = 'asclaras-introducao-vista';


  const POSTURAS = [
    ['assertiva', 'Assertivas'],
    ['agressiva', 'Agressivas'],
    ['passiva', 'Passivas'],
    ['passivo-agressiva', 'Passivo-agressivas']
  ];
  const DEF_ASSERTIVA = 'Uma resposta assertiva diz o que sentes e o que precisas, de forma direta, sem atacar a outra pessoa e sem desistir de ti. A raiva pode estar lá dentro.';
  const LENTES = { 'injustiça': 'a injustiça', 'ameaça': 'a ameaça ao que é teu', 'desrespeito': 'sentir desrespeito' };

  const $ = (sel) => document.querySelector(sel);
  const jogo = $('.jogo');
  const palco = $('#palco');
  const painel = $('#painel');
  const hud = $('#hud');
  const intro = $('#intro');
  const conversa = $('#conversa');

  let estado = null;
  // consentimento | introducao | menu | conversa (a fase está em estado.fase) | avaliar | fim | perfil
  // Se o registo estiver configurado, o consentimento vem antes de tudo, em cada visita
  // (nos laboratórios o computador é partilhado, não se herda o consentimento de outra pessoa).
  const depoisConsentimento = () => (introducaoVista() ? 'menu' : 'introducao');
  let modo = Registo.configurado() ? 'consentimento' : depoisConsentimento();
  let partida = 0;
  let desde = 0;             // quando apareceu a pergunta atual, para medir o tempo de resposta
  let passoIntro = 0;
  let registo = [];          // a conversa no ecrã, de cima para baixo
  let passoFim = 0;          // página do final: 0 mapa, 1 conclusões, 2 como acabou
  let resultados = carregar();

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const maiusc = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const semAspas = (s) => s.replace(/^«|»$/g, '');

  // Referências ao outro com o artigo certo: o Tomás, a Inês, o professor Vidal.
  function ref(forma) {
    const c = estado.cen;
    const a = (c.artigos || { o: 'o', ao: 'ao', do: 'do', no: 'no' })[forma];
    return `${a} ${c.outro}`;
  }
  const nomeCurto = () => estado.cen.nomeCurto || estado.cen.outro;

  // Resultados guardados só neste navegador, para o perfil entre cenários.
  function carregar() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (_) { return {}; }
  }
  function introducaoVista() {
    try { return localStorage.getItem(CHAVE_INTRO) === '1'; } catch (_) { return false; }
  }
  function marcarIntroducao() {
    try { localStorage.setItem(CHAVE_INTRO, '1'); } catch (_) { /* volta a aparecer na próxima visita */ }
  }
  function guardar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(resultados)); } catch (_) { /* sem armazenamento, fica só em memória */ }
  }

  // ---------- O que achaste e o que foi ----------

  // Durante a conversa nada diz ao jogador que atitude teve. No fim, primeiro marca ele, depois mostra-se.
  const ACHAS = [
    ['passiva', 'deixei passar'],
    ['assertiva', 'disse o que precisava, sem atacar'],
    ['passivo-agressiva', 'mandei uma indireta'],
    ['agressiva', 'ataquei']
  ];

  // As tuas respostas por ordem: a abertura e uma por ronda.
  const minhas = () => [estado.abertura, ...estado.rondas];
  const textoDe = (m) => m.resposta || m.texto;
  const marcadas = () => minhas().filter((m) => m.achou).length;

  // A conversa inteira, com algo por baixo de cada resposta tua: primeiro as marcas, depois o que foi.
  // porBaixoOutro (opcional) recebe a ordem da fala do outro: 0 é a abertura, a última é a do fim.
  function conversaCom(porBaixo, porBaixoOutro) {
    let k = -1;
    let f = -1;
    return `<div class="revisao">${registo.map((x) => {
      if (x.quem === 'outro') {
        f += 1;
        const nota = porBaixoOutro ? porBaixoOutro(f) : '';
        return nota ? `<div class="dele">${linha(x)}${nota}</div>` : linha(x);
      }
      if (x.quem !== 'eu') return linha(x);
      k += 1;
      return `<div class="minha">${linha(x)}${porBaixo(minhas()[k], k)}</div>`;
    }).join('')}</div>`;
  }

  function desenharAvaliar() {
    painel.innerHTML = `
      <h2 class="fim-titulo" tabindex="-1">Como achas que respondeste?</h2>
      <p>Esta foi a tua conversa. Por baixo de cada resposta tua, marca a atitude que achas que tiveste.</p>
      <ul class="legenda">${ACHAS.map(([p, o]) => `<li><strong>${maiusc(p)}:</strong> ${esc(o)}</li>`).join('')}</ul>
      ${conversaCom((m, k) => `
        <fieldset class="marcas">
          <legend>A minha resposta foi</legend>
          ${ACHAS.map(([p]) => `<label class="marca"><input type="radio" name="achou-${k}" value="${p}"${m.achou === p ? ' checked' : ''}><span>${maiusc(p)}</span></label>`).join('')}
        </fieldset>`)}
      <div class="acoes verificar">
        <button class="avancar" data-acao="verificar" disabled>Verificar</button>
        <span id="marcadas" aria-live="polite"></span>
      </div>`;
    contarMarcadas();
  }

  function contarMarcadas() {
    const n = marcadas();
    const total = minhas().length;
    $('#marcadas').textContent = n === total ? 'Está tudo marcado.' : `${n} de ${total} respostas marcadas`;
    painel.querySelector('[data-acao=verificar]').disabled = n < total;
  }

  function verificar() {
    const todas = minhas();
    if (marcadas() < todas.length) return;
    Registo.evento('autoavaliacao', { respostas: todas.map((m, k) => ({ ronda: k, texto: textoDe(m), postura: m.postura, achou: m.achou })), ms: ms() });
    Object.assign(resultados[estado.cen.id], { certas: todas.filter((m) => m.achou === m.postura).length, avaliadas: todas.length });
    guardar();
    modo = 'fim';
  }

  // O desencontro que mais se repetiu, dito numa frase.
  function leituraAchou() {
    const todas = minhas();
    const certas = todas.filter((m) => m.achou === m.postura).length;
    const pares = {};
    for (const m of todas) if (m.achou !== m.postura) {
      const par = `${m.achou}|${m.postura}`;
      pares[par] = (pares[par] || 0) + 1;
    }
    const maior = Object.entries(pares).sort((a, b) => b[1] - a[1])[0];
    if (!maior) return `Reconheceste a tua atitude nas ${todas.length} respostas.`;
    const [achou, foi] = maior[0].split('|');
    const n = maior[1];
    return `${certas ? `Reconheceste a tua atitude em ${certas} de ${todas.length} respostas.` : 'Em nenhuma resposta a atitude foi a que achaste.'} ${certas ? (n === 1 ? 'Noutra' : `Noutras ${n}`) : n === 1 ? 'Numa' : `Em ${n}`} achaste que a atitude era ${achou}, e foi ${foi}.`;
  }

  const etiqueta = (p) => `<span class="etiqueta zona-${p}">${maiusc(p)}</span>`;

  // O mapa: a mesma conversa, agora com a atitude de cada fala.
  function desenharMapa() {
    const { outro } = Motor.linhas(estado);
    const daMinha = (m) => (m.achou === m.postura
      ? `<div class="veredito"><span>Achaste e foi ${etiqueta(m.postura)}</span></div>`
      : `<div class="veredito diferente"><span>Achaste ${etiqueta(m.achou)}</span><span>Foi ${etiqueta(m.postura)}</span></div>`);
    const daDele = (f) => {
      if (!f) return '';   // a abertura ainda não responde a nada
      return `<div class="veredito"><span>A atitude ${dePron()} foi ${etiqueta(outro[f - 1].postura)}</span></div>`;
    };
    return conversaCom(daMinha, daDele);
  }

  // ---------- A conversa, que cresce para baixo ----------

  function ouvirOutro() {
    const r = Motor.ronda(estado);
    if (r.viste && r.pista) registo.push({ quem: 'narra', texto: r.pista });
    registo.push({ quem: 'outro', texto: r.fala });
  }

  function linha(r) {
    if (r.quem === 'narra') return `<p class="msg-narra">${esc(r.texto)}</p>`;
    return balao(r.quem, r.texto);
  }

  function balao(quem, texto, nota) {
    const outro = quem === 'outro';
    return `
      <div class="msg ${outro ? 'msg-outro' : 'msg-eu'}">
        <span class="msg-nome">${esc(outro ? nomeCurto() : 'Tu')}${nota ? ` · ${esc(nota)}` : ''}</span>
        <p>${esc(semAspas(texto))}</p>
      </div>`;
  }

  // ---------- Zona de responder, em baixo ----------

  function desenharResponder() {
    if (estado.fase === 'reacao') {
      const i = estado.cen.inicio;
      painel.innerHTML = `
        <p class="zona-pergunta">${esc(i.pergunta)}</p>
        <p class="vez-nota">${esc(i.nota)}</p>
        <div class="opcoes">${i.opcoes.map((o, k) => `<button class="opcao" data-reacao="${k}">${esc(o.texto)}</button>`).join('')}</div>`;
      return;
    }
    const n = estado.rondas.length;
    painel.innerHTML = `
      <p class="zona-pergunta">O que respondes?${n ? ` <small>Ronda ${n} de ${Motor.RONDAS}</small>` : ''}</p>
      <div class="opcoes">${Motor.respostas(estado).map((o) => `<button class="opcao" data-postura="${o.postura}">${esc(o.texto)}</button>`).join('')}</div>`;
  }

  // ---------- Final ----------

  const pron = () => estado.cen.pronome;               // ele | ela
  const dePron = () => 'd' + estado.cen.pronome;       // dele | dela

  // O que a tua atitude fez nesta conversa, dito a partir do que aconteceu e não como regra geral.
  function leituraFinal() {
    const c = Motor.contar(estado);
    const total = Motor.RONDAS + 1;
    const dom = Motor.dominante(estado);
    const at = estado.final.atitude;
    const abriu = at === 'abre';
    const O = maiusc(ref('o'));
    const vezes = (p) => `em ${c[p]} de ${total} respostas`;
    const fimOutro = { abre: 'abriu-se', justifica: 'continuou a esquivar-se', defende: 'manteve uma atitude agressiva', desliga: 'fechou-se' }[at];

    if (dom === 'assertiva' && estado.fim.tipo === 'cedeu') {
      return ['Cedeste no fim', [
        `A tua atitude foi assertiva ${vezes(dom)}, mas a última resposta deixou cair o que tinhas pedido.`,
        `${O} ficou com a ideia de que o assunto estava resolvido.`]];
    }
    if (dom === 'assertiva' && abriu) {
      return ['A assertividade ajudou', [
        `A tua atitude foi assertiva ${vezes(dom)}. Disseste o que precisavas sem atacar, e ${ref('o')} ${fimOutro}.`,
        'Nem sempre acontece. Noutra partida, as mesmas respostas podem encontrar uma reação agressiva.']];
    }
    if (dom === 'assertiva') {
      return [`A tua atitude foi assertiva, a ${dePron()} não`, [
        `A tua atitude foi assertiva ${vezes(dom)}, e mesmo assim ${ref('o')} ${fimOutro}. Há conversas assim, e a reação ${dePron()} não depende de ti.`,
        `O que dependia de ti ficou feito: disseste o que precisavas, sem atacar e sem desistir. Daqui para a frente podes terminar a conversa, voltar a ela noutro dia ou pedir ajuda a alguém.`]];
    }
    if (dom === 'agressiva') {
      const cegas = estado.rondas.filter((r) => !r.viste && r.pista).length;
      return ['O que a agressividade escondeu', [
        `A tua atitude foi agressiva ${vezes(dom)}. Disseste o que te incomodava, mas a conversa passou a ser sobre o tom.`,
        cegas ? `A raiva estreita a atenção. Por isso, depois de atacares, o jogo deixou de te mostrar a linguagem corporal ${ref('do')}, em ${cegas} ${cegas === 1 ? 'ronda' : 'rondas'}. Podes vê-la em baixo, em «O que te escapou».` : '',
        abriu ? `${O} abriu-se na mesma. Pode acontecer, mas era o menos provável.` : '']];
    }
    if (dom === 'passiva') {
      return ['O que ficou do teu lado', [
        `A tua atitude foi passiva ${vezes(dom)}. Evitaste a discussão, e isso dá alívio no momento.`,
        `${O} não ficou a saber o que precisavas. O problema não desapareceu, ficou só contigo.`]];
    }
    if (dom === 'passivo-agressiva') {
      return ['O que ficou por dizer', [
        `A tua atitude foi passivo-agressiva ${vezes(dom)}. ${O} percebeu que havia desagrado, mas não o que querias que mudasse.`,
        abriu ? `${O} abriu-se na mesma. Pode acontecer, mas era o menos provável.` : '']];
    }
    const partes = Motor.POSTURAS.filter((p) => c[p]).map((p) => `${c[p]} ${c[p] === 1 ? p : p.replace('agressiva', 'agressivas').replace(/^(assertiva|passiva)$/, '$1s')}`);
    return ['A tua atitude foi mudando', [
      `Em ${total} respostas, ${partes.join(', ').replace(/, ([^,]*)$/, ' e $1')}. No fim, ${ref('o')} ${fimOutro}.`,
      'O mapa mostra em que momentos mudaste, e como foi a reação logo a seguir.']];
  }

  // Os sinais que a agressividade tapou.
  function desenharEscapou() {
    const mostrar = estado.rondas.filter((r) => !r.viste && r.pista);
    const verdade = estado.cen.descricaoVerdade[estado.verdade];
    const quando = estado.sabeNaRonda === null
      ? `Não chegaste a saber: ${verdade}.`
      : estado.sabeNaRonda > Motor.RONDAS ? `Só no fim da conversa soubeste que ${verdade}.` : `Na ronda ${estado.sabeNaRonda} soubeste que ${verdade}.`;
    return `
      <section class="bloco">
        <h3>${mostrar.length ? 'O que te escapou' : 'O que se passava'}</h3>
        <div class="escapou">
          ${mostrar.map((r) => `<p>Quando ${pron()} disse <span class="citacao">«${esc(r.fala)}»</span>: ${esc(r.pista)} Tinhas acabado de atacar, e não reparaste.</p>`).join('')}
          <p>${esc(quando)} Noutra partida pode ser diferente.</p>
        </div>
      </section>`;
  }

  // O final em três páginas: o mapa, o que se tira dele, e como a história acabou.
  function desenharFim() {
    const cen = estado.cen;
    const passo = `<small>${passoFim + 1} de 3</small>`;
    const anterior = '<button class="pausa secundario" data-acao="fim-anterior">Anterior</button>';
    const seguir = '<button class="avancar" data-acao="fim-seguinte">Seguinte</button>';

    if (passoFim === 0) {
      painel.innerHTML = `
        <h2 class="fim-titulo" tabindex="-1">O mapa da conversa ${passo}</h2>
        <p>${esc(leituraAchou())}</p>
        ${desenharMapa()}
        <div class="acoes verificar">${seguir}</div>`;
      return;
    }

    if (passoFim === 1) {
      const [titulo, frases] = leituraFinal();
      painel.innerHTML = `
        <h2 class="fim-titulo" tabindex="-1">${esc(titulo)} ${passo}</h2>
        ${frases.filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join('')}
        <p>${esc(cen.gatilhos[estado.primeiraReacao.lente] || '')}</p>
        <p class="definicao">${esc(DEF_ASSERTIVA)}</p>
        ${desenharEscapou()}
        <div class="acoes verificar">${anterior}${seguir}</div>`;
      return;
    }

    const f = estado.fim;
    const i = ORDEM.indexOf(cen.id);
    const outroCenario = ORDEM[i + 1];
    const todos = ORDEM.every((id) => resultados[id]);
    painel.innerHTML = `
      <h2 class="fim-titulo" tabindex="-1">Como acabou: ${esc(f.titulo)} ${passo}</h2>
      <div class="palco palco-fim">${Cena.desenhar(Object.assign({}, estado, { eu: 1 }), null)}</div>
      <p class="narracao fim-cena">${esc(f.texto)}</p>
      <div class="acoes verificar">
        ${anterior}
        ${todos ? '<button class="avancar" data-acao="perfil">Ver o teu perfil</button>' : ''}
        ${!todos && outroCenario ? `<button class="avancar" data-cenario="${outroCenario}">Cenário ${i + 2}</button>` : ''}
        <button class="pausa secundario" data-cenario="${cen.id}">Jogar outra vez</button>
        <button class="pausa secundario" data-acao="menu">Voltar aos cenários</button>
      </div>`;
  }

  // n de total, com a barra em proporção do total.
  function barra(rotulo, n, total) {
    const pct = total ? (n / total) * 100 : 0;
    return `
      <div class="espelho-linha">
        <span>${rotulo}</span>
        <div class="espelho-barra"><div style="width:${pct}%"></div></div>
        <span class="espelho-n">${n} de ${total}</span>
      </div>`;
  }

  // Perfil: só depois dos três cenários, porque um padrão precisa de mais do que uma conversa.
  function desenharPerfil() {
    hud.innerHTML = '';
    palco.innerHTML = `<div class="titulo-jogo"><h1>${esc(NOME_JOGO)}</h1><p>O teu perfil</p></div>`;
    const rs = ORDEM.map((id) => resultados[id]).filter(Boolean);
    const vazio = () => ({ 'assertiva': 0, 'agressiva': 0, 'passiva': 0, 'passivo-agressiva': 0 });
    const posturas = vazio();
    const ataque = vazio();   // como respondeste depois de a outra pessoa atacar
    const lentes = {};
    for (const r of rs) {
      for (const k in posturas) posturas[k] += r.posturas[k];
      for (const x of r.rondas) if (x.atitude === 'defende') ataque[x.postura] += 1;
      if (LENTES[r.gatilho]) lentes[r.gatilho] = (lentes[r.gatilho] || 0) + 1;
    }
    const soma = (o) => Object.values(o).reduce((a, b) => a + b, 0);
    const totalP = soma(posturas);
    const totalA = soma(ataque);
    const [lente, vezes] = Object.entries(lentes).sort((a, b) => b[1] - a[1])[0] || [];
    const gatilho = vezes >= 2
      ? `Em ${vezes} dos ${rs.length} cenários, o primeiro gatilho da tua raiva foi ${LENTES[lente]}.`
      : 'O teu ponto de partida mudou de cenário para cenário.';

    const avaliadas = rs.reduce((a, x) => a + (x.avaliadas || 0), 0);
    const certas = rs.reduce((a, x) => a + (x.certas || 0), 0);

    painel.innerHTML = `
      <h2 class="fim-titulo">O teu perfil nos três cenários</h2>
      <section class="espelho-bloco">
        <h3>O que te dá raiva</h3>
        <p>${esc(gatilho)}</p>
      </section>
      <section class="espelho-bloco">
        <h3>Como disseste as coisas</h3>
        <p>Nos três cenários deste ${totalP} respostas.</p>
        ${POSTURAS.map(([k, nome]) => barra(nome, posturas[k], totalP)).join('')}
        ${avaliadas ? `<p>Reconheceste a tua atitude em ${certas} de ${avaliadas} respostas.</p>` : ''}
      </section>
      <section class="espelho-bloco">
        <h3>Quando a outra pessoa atacou</h3>
        ${totalA ? `
          <p>Aconteceu ${totalA === 1 ? 'uma vez' : `${totalA} vezes`}. A seguir, respondeste assim:</p>
          ${POSTURAS.map(([k, nome]) => barra(nome, ataque[k], totalA)).join('')}`
          : '<p>Nos três cenários, não aconteceu.</p>'}
        <p class="definicao">${esc(DEF_ASSERTIVA)}</p>
      </section>
      <div class="acoes">
        <button class="avancar" data-acao="menu">Voltar aos cenários</button>
        <button class="pausa secundario" data-acao="apagar">Apagar resultados</button>
      </div>`;
  }

  function desenharConsentimento() {
    hud.innerHTML = '';
    palco.innerHTML = `<div class="titulo-jogo titulo-intro"><h1>${esc(NOME_JOGO)}</h1><p>Antes de começar</p></div>`;
    painel.innerHTML = `
      <p class="intro-texto">Este jogo faz parte de um estudo sobre conversas difíceis. Se aceitares, as tuas escolhas ficam registadas: as respostas, como achas que respondeste e o tempo que demoras a decidir.</p>
      <p class="intro-texto">Não é registado o teu nome, o teu email nem o endereço do computador. Podes desistir a qualquer momento, basta fechar a página. Jogar sem registar é igual em tudo.</p>
      <label class="zona-pergunta" for="codigo">Código anónimo (opcional)</label>
      <p class="vez-nota">Para ligar este jogo aos questionários: as duas primeiras letras do nome próprio da tua mãe, as duas primeiras do nome próprio do teu pai, e o dia e o mês em que nasceste. Por exemplo, mãe Maria, pai José, nascido a 7 de março: MAJO0703.</p>
      <input id="codigo" class="codigo" maxlength="12" autocomplete="off" spellcheck="false">
      <div class="acoes">
        <button class="avancar" data-acao="aceitar">Aceito, registar as minhas escolhas</button>
        <button class="pausa secundario" data-acao="recusar">Jogar sem registar</button>
      </div>`;
  }

  function desenharIntroducao() {
    const passos = window.INTRODUCAO;
    const p = passos[passoIntro];
    const ultimo = passoIntro === passos.length - 1;
    hud.innerHTML = '';
    palco.innerHTML = `<div class="titulo-jogo titulo-intro"><h1>${esc(p.titulo)}</h1><p>${passoIntro + 1} de ${passos.length}</p></div>`;
    painel.innerHTML = `
      ${p.texto.map((t) => `<p class="intro-texto">${esc(t)}</p>`).join('')}
      <div class="acoes">
        <button class="avancar" data-acao="${ultimo ? 'fim-intro' : 'seguinte'}">${ultimo ? 'Ver as conversas' : 'Seguinte'}</button>
        ${passoIntro > 0 ? '<button class="pausa secundario" data-acao="anterior">Anterior</button>' : ''}
        ${ultimo ? '' : '<button class="pausa secundario" data-acao="fim-intro">Saltar a introdução</button>'}
      </div>`;
  }

  function desenharMenu() {
    hud.innerHTML = '';
    document.title = NOME_JOGO;
    palco.innerHTML = `<div class="titulo-jogo"><h1>${esc(NOME_JOGO)}</h1><p>Três conversas difíceis</p></div>`;
    const todos = ORDEM.every((id) => resultados[id]);
    painel.innerHTML = `
      <p>Cada conversa tem ${Motor.RONDAS} rondas. A outra pessoa fala e escolhes o que responder. A reação dela muda de partida para partida. No fim, marcas como achas que respondeste e vês o mapa da conversa.</p>
      <div class="cenarios">
        ${ORDEM.map((id) => {
          const c = window.CENARIOS[id];
          return `
            <button class="cartao" data-cenario="${id}">
              <span class="cartao-numero">Cenário ${c.numero}${resultados[id] ? ' · feito' : ''}</span>
              <span class="cartao-titulo">${esc(c.titulo)}</span>
              <span class="cartao-resumo">${esc(c.resumo)}</span>
            </button>`;
        }).join('')}
      </div>
      <div class="acoes">
        ${todos ? '<button class="avancar" data-acao="perfil">Ver o teu perfil</button>' : ''}
        <button class="pausa secundario" data-acao="rever-intro">Rever a introdução</button>
      </div>`;
  }

  function render() {
    const emConversa = modo === 'conversa';
    jogo.classList.toggle('em-conversa', emConversa);
    jogo.classList.toggle('fim-ecra', modo === 'fim' || modo === 'avaliar');
    // Antes da primeira fala não há conversa: as escolhas ocupam o lugar dela.
    const antes = emConversa && estado.fase === 'reacao';
    jogo.classList.toggle('sem-conversa', antes);
    conversa.hidden = !emConversa || antes;
    intro.hidden = !antes;
    const ecra = { consentimento: desenharConsentimento, introducao: desenharIntroducao, menu: desenharMenu, perfil: desenharPerfil }[modo];
    if (ecra) { ecra(); window.scrollTo(0, 0); return; }

    // Depois da conversa: primeiro as tuas marcas, depois o mapa com o que foi.
    if (modo === 'avaliar' || modo === 'fim') {
      palco.innerHTML = '';
      hud.innerHTML = '';
      if (modo === 'fim') desenharFim();
      else desenharAvaliar();
      window.scrollTo(0, 0);
      painel.querySelector('h2').focus({ preventScroll: true });
      desde = performance.now();
      return;
    }

    // Durante a conversa a tua personagem não mostra a atitude que tiveste, nem a cena muda com ela.
    palco.innerHTML = Cena.desenhar(Object.assign({}, estado, { eu: 1 }), null, null, antes ? null : 'tenso');
    if (!intro.hidden) {
      intro.innerHTML = `<span>${esc(estado.cen.introducao)}</span><span class="intro-narra">${esc(estado.cen.inicio.narracao)}</span>`;
    }
    hud.innerHTML = '';
    conversa.innerHTML = registo.map(linha).join('');
    desenharResponder();
    // Só depois de a zona de responder ter o tamanho final, para a última fala não ficar tapada.
    conversa.scrollTop = conversa.scrollHeight;
    const primeiro = painel.querySelector('button');
    if (primeiro) primeiro.focus({ preventScroll: true });
    desde = performance.now();
  }

  const ms = () => Math.round(performance.now() - desde);

  function comecar(id) {
    estado = Motor.novo(window.CENARIOS[id]);
    partida += 1;
    registo = [];
    passoFim = 0;
    modo = 'conversa';
    Registo.definirContexto({ cenario: id, partida });
    Registo.evento('cenario_inicio', { verdade: estado.verdade });
  }

  function reagir(i) {
    const op = estado.cen.inicio.opcoes[i];
    Registo.evento('reacao', { i, texto: op.texto, lente: op.lente, ms: ms() });
    Motor.reagir(estado, i);
    const a = estado.cen.abertura;
    if (a.pista) registo.push({ quem: 'narra', texto: a.pista });
    registo.push({ quem: 'outro', texto: a.fala });
  }

  function responder(postura) {
    const r = Motor.ronda(estado);   // null na abertura
    const ops = Motor.respostas(estado);
    const texto = ops.find((o) => o.postura === postura).texto;
    Registo.evento('opcao', {
      no: r ? r.no.id : 'abertura', ronda: r ? r.n : 0, atitude: r ? r.atitude : null, viste: r ? r.viste : null,
      texto, postura, ordem: ops.map((o) => o.postura), ms: ms()
    });
    Motor.responder(estado, postura);
    registo.push({ quem: 'eu', texto });
    if (estado.fase === 'fim') {
      resultados[estado.cen.id] = Motor.resumo(estado);
      guardar();
      Registo.evento('fim', resultados[estado.cen.id]);
      registo.push({ quem: 'outro', texto: estado.final.fala });
      modo = 'avaliar';
    } else {
      ouvirOutro();
    }
  }

  // As marcas só mudam o contador e o botão, para a página não saltar.
  painel.addEventListener('change', (ev) => {
    const m = /^achou-(\d+)$/.exec(ev.target.name || '');
    if (!m) return;
    minhas()[Number(m[1])].achou = ev.target.value;
    contarMarcadas();
  });

  painel.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;

    if (d.cenario) comecar(d.cenario);
    else if (d.reacao) reagir(Number(d.reacao));
    else if (d.postura) responder(d.postura);
    else if (d.acao === 'aceitar') {
      const cod = document.querySelector('#codigo');
      Registo.consentir(cod ? cod.value : '');
      modo = depoisConsentimento();
    } else if (d.acao === 'recusar') modo = depoisConsentimento();
    else if (d.acao === 'verificar') verificar();
    else if (d.acao === 'fim-seguinte') passoFim += 1;
    else if (d.acao === 'fim-anterior') passoFim -= 1;
    else if (d.acao === 'seguinte') passoIntro += 1;
    else if (d.acao === 'anterior') passoIntro -= 1;
    else if (d.acao === 'fim-intro') {
      marcarIntroducao();
      modo = 'menu';
    } else if (d.acao === 'rever-intro') {
      passoIntro = 0;
      modo = 'introducao';
    } else if (d.acao === 'menu' || d.acao === 'perfil') modo = d.acao;
    else if (d.acao === 'apagar') {
      resultados = {};
      guardar();
      modo = 'menu';
    }
    render();
  });

  render();
})();
