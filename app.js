/* Prévia Social Kids · Intensolve. Tudo aqui é demonstração. */
document.documentElement.classList.add('js');
const $ = id => document.getElementById(id);

/* ---------- atendente no WhatsApp (demonstração) ---------- */
/* tabela de exemplo, a mesma da loja: tamanho pela altura, um acima se o peso passar do limite. taste-skill-ignore: números são tamanhos de roupa */
const TAB = [['02',95,16],['04',108,20],['06',120,25],['08',132,31],['10',144,38],['12',154,45],['14',164,53],['16',176,64]]; /* taste-skill-ignore: tamanhos de roupa */
const TERNO = {
  'Casamento': {n:'Terno completo Azul Marinho', p:'R$ 349,90', img:'p11795.jpg'},
  'Formatura': {n:'Terno completo Preto', p:'R$ 349,90', img:'p11824.jpg'},
  'Batizado':  {n:'Colete e calça Azul Bebê', p:'R$ 199,90', img:'p11591.jpg'},
  'Aniversário': {n:'Terno Verde Menta', p:'R$ 349,90', img:'p11467.jpg'}
};
const INDICO = {n:'Terno completo Índico', p:'R$ 349,90', img:'p12058.jpg'};
const conversa = {festa:null, data:null, dias:0};
const msgs = $('wa-msgs'), resp = $('wa-resp'), st = $('wa-st');
const esperar = ms => new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms));
const dataMais = d => { const x = new Date(); x.setDate(x.getDate() + d); return x; };
/* taste-skill-ignore: data dd/mm */
const ddmm = x => String(x.getDate()).padStart(2,'0') + '/' + String(x.getMonth()+1).padStart(2,'0');

function bolha(tipo, html){
  const d = document.createElement('div');
  d.className = 'm ' + tipo; d.innerHTML = html;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  return d;
}
async function bot(html, ms = 700){
  st.textContent = 'digitando...';
  const t = bolha('bot digita', 'digitando...');
  await esperar(ms);
  t.remove(); st.textContent = 'online';
  return bolha('bot', html);
}
function opcoes(lista){
  resp.innerHTML = '';
  lista.forEach(([rotulo, fn, forte]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip' + (forte ? ' forte' : ''); b.textContent = rotulo;
    b.onclick = () => { resp.innerHTML = ''; fn(rotulo); };
    resp.appendChild(b);
  });
  msgs.scrollTop = msgs.scrollHeight;
}
async function inicio(){
  msgs.innerHTML = ''; resp.innerHTML = '';
  await bot('Oi! Aqui é a atendente virtual da Social Kids. Que bom ter você aqui.', 500);
  await bot('Qual é a festa?', 600);
  opcoes([...Object.keys(TERNO).map(f => [f, escolherFesta]), ['Sou lojista', lojista]]);
}
async function escolherFesta(f){
  conversa.festa = f; bolha('eu', f);
  const d1 = dataMais(12), d2 = dataMais(4);
  await bot(f === 'Formatura' ? 'Parabéns pela formatura! E qual é a data?' : 'Que lindo! E qual é a data?');
  opcoes([['Dia ' + ddmm(d1), () => escolherData(d1, 12)], ['Dia ' + ddmm(d2), () => escolherData(d2, 4)]]);
}
async function escolherData(d, dias){
  conversa.data = ddmm(d); conversa.dias = dias; bolha('eu', 'Dia ' + conversa.data);
  await bot('Anotei. Agora me fala a altura e o peso dele? A idade sozinha engana, cada criança tem um biotipo.', 900);
  resp.innerHTML = `<form class="wa-form" id="wa-form"><label>Altura (cm)<input id="wa-alt" type="number" inputmode="numeric" min="70" max="190" value="128" required></label><label>Peso (kg)<input id="wa-peso" type="number" inputmode="numeric" min="8" max="90" value="27" required></label><button class="chip forte" type="submit">Enviar</button></form>`;
  const audio = document.createElement('button');
  audio.type = 'button'; audio.className = 'chip'; audio.textContent = 'Mandar por áudio';
  resp.appendChild(audio);
  $('wa-form').onsubmit = e => { e.preventDefault(); const a = +$('wa-alt').value, p = +$('wa-peso').value; resp.innerHTML = ''; bolha('eu', (a/100).toFixed(2).replace('.', ',') + ' m e ' + p + ' kg'); tamanho(a, p); };
  msgs.scrollTop = msgs.scrollHeight;
  audio.onclick = () => { resp.innerHTML = ''; bolha('eu audio', '<span class="onda">0:07 <i></i></span><q>Ele tem um e vinte e oito e pesa vinte e sete quilos</q>'); tamanho(128, 27, true); };
}
async function tamanho(alt, peso, porAudio){
  let i = TAB.findIndex(x => alt <= x[1]); if (i < 0) i = TAB.length - 1;
  const subiu = peso > TAB[i][2] && i < TAB.length - 1; if (subiu) i++;
  const t = TAB[i][0];
  const terno = t === '02' /* taste-skill-ignore: tamanho de roupa */ ? INDICO : TERNO[conversa.festa];
  if (porAudio) await bot('Ouvi seu áudio, obrigada!', 600);
  await bot(`Para ${(alt/100).toFixed(2).replace('.', ',')} m e ${peso} kg, o tamanho é o <b>${t}</b>.${subiu ? ' Subi um número pelo peso, para vestir com conforto.' : ''}`, 1000);
  await bot(`Separei este para ${conversa.festa === 'Formatura' ? 'a' : 'o'} ${conversa.festa.toLowerCase()}:<a class="card" href="loja/index.html" target="_blank" rel="noopener"><img src="assets/${terno.img}" alt=""><span><b>${terno.n}</b><span>${terno.p}</span><em>Tamanho ${t} já marcado</em><u>Ver no site</u></span></a>`, 900);
  if (conversa.dias >= 8){
    await bot(`Para o dia ${conversa.data}, pedindo até ${ddmm(dataMais(3))} chega antes da festa. Pode pagar no Pix ou no cartão pelo link.`, 900);
    opcoes([['Quero esse', fechar, true], ['Ver outras cores', outras], ['Começar de novo', inicio]]);
  } else {
    await bot(`Para o dia ${conversa.data} o prazo fica apertado. Vou chamar a Andreia, que vê o envio mais rápido com você.`, 900);
    await esperar(700);
    bolha('sis', 'Andreia entrou na conversa');
    await bot(`<span class="nome">Andreia · Social Kids</span>Oi! Já li tudo aqui: ${conversa.festa.toLowerCase()} dia ${conversa.data}, tamanho ${t}. Vamos ver o envio mais rápido para chegar a tempo.`, 1100);
    opcoes([['Começar de novo', inicio]]);
  }
}
async function fechar(r){
  bolha('eu', r);
  await bot('Perfeito! O pedido cai no painel da loja com a data da festa, e você recebe o rastreio por aqui assim que sair.', 900);
  opcoes([['Começar de novo', inicio]]);
}
async function outras(r){
  bolha('eu', r);
  await bot('Temos azul royal, azul bebê, bege, preto, índico, verde menta e cinza claro, todos no tamanho que você precisa. Te mando o link da vitrine com o filtro pronto.<a class="card" href="loja/index.html" target="_blank" rel="noopener"><img src="assets/p11879.jpg" alt=""><span><b>Ternos Social Kids</b><span>do 02 ao 16</span><u>Abrir a vitrine</u></span></a>', 1000);
  opcoes([['Começar de novo', inicio]]);
}
async function lojista(r){
  bolha('eu', 'Tenho uma loja em Varginha e quero revender');
  await bot('Que bom! Te mando o catálogo de atacado, com a grade do 02 ao 16 e as condições.', 800);
  await bot('<span class="doc"><i>PDF</i>Catálogo de atacado Social Kids</span>', 700);
  await bot('Me manda o CNPJ da loja? A Francieli confirma o cadastro e libera os preços de atacado no site.', 900);
  opcoes([['Começar de novo', inicio]]);
}
if (msgs){
  const io0 = new IntersectionObserver(es => { if (es[0].isIntersecting){ io0.disconnect(); inicio(); } }, {threshold:.35});
  io0.observe(msgs);
}

/* ---------- site no computador: escala o iframe para a moldura ---------- */
function escalarPC(){ const v = $('vista'), f = $('ifpc'); if (!v || !v.clientWidth) return; const s = v.clientWidth/1366; f.style.transform = 'scale(' + s + ')'; v.style.height = Math.round(1100*s*.62) + 'px'; }
addEventListener('resize', escalarPC); escalarPC();

/* ---------- painel de demonstração (dados fictícios) ---------- */
const COLS = [['novo','Novos'],['sep','Separando'],['pronto','Pronto para enviar'],['env','Enviado']];
const CAN = {site:['Site','c-site'],atc:['Atacado','c-atc'],shp:['Shopee','c-shp'],ml:['Mercado Livre','c-ml'],tts:['TikTok Shop','c-tts'],wa:['WhatsApp','c-wa']};
const P = [
  {id:1,n:'Mariana L.',c:'wa',d:'Terno completo azul marinho · tam. 08 · casamento dia 21',h:'23:40',s:'novo'},
  {id:2,n:'Loja Pequenos Passos',c:'atc',d:'Atacado · 24 peças, grade 04 ao 14',h:'08:52',s:'novo'},
  {id:3,n:'Camila R.',c:'ml',d:'Terno preto · tam. 06 · formatura dia 17',h:'08:31',s:'novo'},
  {id:4,n:'Beatriz S.',c:'tts',d:'Terno verde menta · tam. 10',h:'08:05',s:'sep'},
  {id:5,n:'Fernanda A.',c:'site',d:'Pai e filho · retirada na loja',h:'07:48',s:'pronto'},
  {id:6,n:'Juliana M.',c:'shp',d:'Suspensório e gravata borboleta',h:'07:20',s:'pronto'},
  {id:7,n:'Patrícia C.',c:'site',d:'Colete e calça bege · tam. 04 · batizado',h:'ontem',s:'env'}
];
const prox = {novo:'sep',sep:'pronto',pronto:'env',env:'env'};
const acao = {novo:'Começar a separar',sep:'Marcar pronto',pronto:'Enviar',env:'Concluído'};
function desenharPainel(){
  const el = $('colunas'); if (!el) return;
  el.innerHTML = COLS.map(([k,nome]) => { const it = P.filter(p => p.s === k);
    return `<div class="colu"><div class="ch">${nome}<b>${it.length}</b></div>${it.map(p => `<button type="button" class="cartao" data-id="${p.id}"><span class="t">${p.n}<small>${p.h}</small></span><p>${p.d}</p><span class="chip-c ${CAN[p.c][1]}">${CAN[p.c][0]}</span><span class="acao">${p.s === 'env' ? 'Concluído' : acao[p.s] + ' →'}</span></button>`).join('')}</div>`; }).join('');
  $('k-sep').textContent = P.filter(p => p.s === 'novo' || p.s === 'sep').length;
  $('k-pronto').textContent = P.filter(p => p.s === 'pronto').length;
  $('k-env').textContent = P.filter(p => p.s === 'env').length;
  el.querySelectorAll('.cartao').forEach(c => c.onclick = () => {
    const p = P.find(x => x.id == c.dataset.id); if (p.s === 'env') return; p.s = prox[p.s]; desenharPainel();
    if (p.s === 'sep') toast('Vídeo do processo aberto', p.c === 'atc' ? 'Montar pedido de atacado: 5 passos, 6 minutos.' : 'Separar e passar o terno: 5 passos, 6 minutos.');
    if (p.s === 'env'){ const nome = p.c === 'atc' ? p.n : p.n.split(' ')[0]; toast('Mensagem pronta para ' + nome, 'Oi, ' + nome + '! Aqui é da Social Kids. Seu pedido já saiu e chega antes da data. Obrigada pela confiança!'); }
  });
}
let tt; function toast(t, m){ const e = $('toast'); e.innerHTML = '<b>' + t + '</b>' + m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 4200); }
desenharPainel();

/* ---------- entrada das seções, em sequência dentro de cada uma ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('vis'); io.unobserve(e.target); } }), {threshold:.12});
document.querySelectorAll('section').forEach(sec => sec.querySelectorAll('.surge').forEach((el, i) => { el.style.transitionDelay = (i * 80) + 'ms'; io.observe(el); }));
