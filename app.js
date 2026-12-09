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

/* ---------- painel da loja (demonstração: estoque e pedidos fictícios) ---------- */
/* Produtos e preços vêm de catalogo.js, o mesmo arquivo que a loja lê. Salvar aqui grava neste navegador e a loja muda na hora. */
const ADM = { v:'produtos', pf:'todos', of:'todos', sel:5, q:'', ed:null, sw:null, pub:{}, pubSite:'', conf:false, abre:5, foco:false };
const HOJE = new Date(); HOJE.setHours(12, 0, 0, 0);
const emDias = n => { const d = new Date(HOJE); d.setDate(d.getDate() + n); return d; };
const fDia = d => d.toLocaleDateString('pt-BR', { weekday:'short', day:'2-digit', month:'2-digit' }).replace('.', '');
const hora = () => new Date().toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' });
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const fBRL = v => v.toFixed(2).replace('.', ',');
const lerBRL = t => { const s = String(t || '').replace(/R\$|\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'); const v = parseFloat(s); return s === '' || isNaN(v) ? NaN : Math.round(v * 100) / 100; };
const PED = [
  {id:1,n:'Mariana L.',c:'WhatsApp',d:'Terno completo Azul Marinho · tam. 08',ev:'Casamento',f:12,h:'ontem, 23:40',s:'novo',
   it:[['Terno completo Azul Marinho · tam. 08','R$ 349,90']],tot:'R$ 349,90',pg:'Pix pelo link da atendente, pago às 23:46',en:'Sedex · Campinas/SP',md:'1,28 m e 27 kg. A atendente indicou o 08.',ob:'Pediu de madrugada, sem falar com ninguém da loja.'},
  {id:2,n:'Loja Pequenos Passos',c:'Atacado',d:'24 peças, grade 04 ao 14',ev:null,f:null,h:'hoje, 08:52',s:'novo',
   it:[['Terno completo Azul Marinho · grade 04 ao 14','12 peças'],['Colete e calça Preto · grade 04 ao 14','12 peças']],tot:'Pela tabela de atacado',pg:'Boleto, cadastro liberado pela Francieli',en:'Transportadora · Varginha/MG',ob:'Primeiro pedido da loja. CNPJ conferido.'},
  {id:3,n:'Camila R.',c:'Mercado Livre',d:'Terno completo Preto · tam. 06',ev:'Formatura',f:8,h:'hoje, 08:31',s:'novo',
   it:[['Terno completo Preto · tam. 06','R$ 349,90']],tot:'R$ 349,90',pg:'Mercado Pago, aprovado',en:'Mercado Envios · Belo Horizonte/MG',ob:'Etiqueta do Mercado Livre pronta para imprimir.'},
  {id:4,n:'Beatriz S.',c:'TikTok Shop',d:'Terno Verde Menta · tam. 10',ev:'Aniversário',f:15,h:'hoje, 08:05',s:'sep',
   it:[['Terno Verde Menta · tam. 10','R$ 349,90']],tot:'R$ 349,90',pg:'Cartão em 3x',en:'Envio do TikTok Shop · Ribeirão Preto/SP',ob:'Veio de um vídeo da loja no TikTok.'},
  {id:5,n:'Fernanda A.',c:'Site',d:'Colete e calça Azul Royal · tam. 04 · retira na loja',ev:'Batizado',f:4,h:'hoje, 07:48',s:'pronto',
   it:[['Colete e calça Azul Royal · tam. 04','R$ 199,90']],tot:'R$ 199,90',pg:'Pix pelo site',en:'Retira na loja · Paraguaçu/MG',md:'1,02 m e 17 kg, pelo Descubra o tamanho do site.',ob:'Avisar no WhatsApp quando estiver separado.'},
  {id:6,n:'Juliana M.',c:'Shopee',d:'Suspensório e gravata borboleta',ev:null,f:null,h:'hoje, 07:20',s:'pronto',
   it:[['Suspensório infantil · Marinho','R$ 24,99'],['Gravata borboleta · Bordô','R$ 14,99']],tot:'R$ 39,98',pg:'Shopee, aprovado',en:'Shopee Envios · Curitiba/PR'},
  {id:7,n:'Patrícia C.',c:'Site',d:'Colete e calça Azul Bebê · tam. 04',ev:'Batizado',f:2,h:'ontem, 16:10',s:'env',
   it:[['Colete e calça Azul Bebê · tam. 04','R$ 199,90']],tot:'R$ 199,90',pg:'Cartão à vista',en:'Sedex · Três Corações/MG',ob:'Código de rastreio enviado no WhatsApp dela.'}
];
function detPed(p){
  const li = (t, v) => v ? `<div><dt>${t}</dt><dd>${v}</dd></div>` : '';
  return `<div class="pd-det" id="pd-det-${p.id}"><dl>${li('Itens', p.it.map(i => `<span class="pd-it">${i[0]}<b>· ${i[1]}</b></span>`).join(''))}${li('Total', p.tot)}${li('Pagamento', p.pg)}${li('Entrega', p.en)}${li('Festa', p.f == null ? '' : `${p.ev}, ${fDia(emDias(p.f))}`)}${li('Medidas', p.md)}${li('Observação', p.ob)}</dl></div>`;
}
const ST = { novo:['Novo','pl-azul'], sep:['Separando','pl-av'], pronto:['Pronto','pl-ok'], env:['Enviado','pl-cinza'] };
const PROX = { novo:'sep', sep:'pronto', pronto:'env' };
const ACAO = { novo:'Começar a separar', sep:'Marcar pronto', pronto:'Enviar' };
const totEst = p => Object.values(p.est).reduce((a, b) => a + b, 0);
const esgotados = p => p.t ? p.t.filter(t => p.est[t] <= 0) : (p.est.un <= 0 ? ['un'] : []);
const baixos = p => p.t ? p.t.filter(t => p.est[t] > 0 && p.est[t] <= 2) : [];
const grade = p => p.t ? 'grade ' + p.t[0] + ' ao ' + p.t[p.t.length - 1] : 'tamanho único';
const lista = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1];
const noTam = (p, ts) => ts[0] === 'un' ? '' : (ts.length > 1 ? ' nos ' : ' no ') + lista(ts);

function situ(p){
  if (!p.on) return '<span class="pl pl-cinza">Fora do site</span>';
  const e = esgotados(p), b = baixos(p);
  if (e.length) return `<span class="pl pl-neg">Esgotado${noTam(p, e)}</span>`;
  if (b.length) return `<span class="pl pl-av">Pouco${noTam(p, b)}</span>`;
  return '<span class="a-ok">No site</span>';
}

function vProdutos(){
  const C = catalogoAtual(), q = ADM.q.toLowerCase();
  const com = { todos:C, esg:C.filter(p => esgotados(p).length), baixo:C.filter(p => baixos(p).length), fora:C.filter(p => !p.on) };
  const nomes = { todos:'Todos', esg:'Com tamanho esgotado', baixo:'Com 2 peças ou menos', fora:'Fora do site' };
  const l = com[ADM.pf].filter(p => (p.n + ' ' + p.c).toLowerCase().includes(q));
  const esg = C.flatMap(p => esgotados(p).map(t => p.n + (t === 'un' ? '' : ' no ' + t)));
  return `<div class="a-tit"><div><p class="a-h">Produtos</p><p class="a-sub">${C.filter(p => p.on).length} produtos no site · ${esg.length ? 'esgotado: ' + lista(esg) : 'nenhum tamanho esgotado'}</p></div></div>
  <div class="cc" role="group" aria-label="Filtrar produtos">${Object.keys(nomes).map(k => `<button type="button" data-pf="${k}" aria-pressed="${ADM.pf === k}"><small>${nomes[k]}</small><b>${com[k].length}</b></button>`).join('')}</div>
  <div class="pr-corpo ${ADM.foco ? 'foco-ed' : 'foco-lista'}">
    <div class="pr-lista">
      <div class="pr-cab" aria-hidden="true"><span></span><span>Produto</span><span class="num">Preço</span><span class="num">Estoque</span></div>
      ${l.length ? l.map(p => `<button type="button" class="pr-l" data-id="${p.id}" aria-pressed="${p.id === ADM.sel}"><img src="assets/${p.img}" alt=""><span class="pr-n"><b>${p.n}</b>${situ(p)}</span><span class="num">${brl(p.p)}</span><span class="num">${totEst(p)} pç</span></button>`).join('') : `<p class="vazio">Nenhum produto ${ADM.q ? 'com “' + esc(ADM.q) + '”' : 'neste filtro'}.</p>`}
    </div>
    ${editor()}
  </div>`;
}

function editor(){
  const b = catalogoAtual().find(p => p.id === ADM.sel);
  if (!ADM.ed || ADM.ed.id !== b.id){ const o = (lerPainel().prod || {})[b.id] || {}, c = CATALOGO.find(x => x.id === b.id);
    ADM.ed = { id:b.id, n:o.n || c.n, d:o.d ?? c.d, pt:fBRL(b.p), dt:b.de ? fBRL(b.de) : '', on:b.on, est:Object.assign({}, b.est) }; }
  const e = ADM.ed;
  return `<div class="ed" id="ed">
    <button type="button" class="ed-volta" id="ed-volta"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg>Todos os produtos</button>
    <div class="ed-cab"><img src="assets/${b.img}" alt=""><div><p class="ed-n">${b.n}</p><p class="ed-m">${b.c} · ${b.tec ? b.tec + ' · ' : ''}${b.cor} · ${grade(b)}</p></div></div>
    <div class="ed-dois">
      <div class="ed-campos">
        <label class="fld" for="ed-n">Nome no site</label>
        <input class="in" id="ed-n" maxlength="70" autocomplete="off" value="${esc(e.n)}" aria-describedby="ed-n-er">
        <p class="er" id="ed-n-er" aria-live="polite"></p>
        <label class="fld" for="ed-p">Preço</label>
        <span class="cx"><i>R$</i><input id="ed-p" inputmode="decimal" autocomplete="off" value="${e.pt}" aria-describedby="ed-p-er"></span>
        <p class="er" id="ed-p-er" aria-live="polite"></p>
        <label class="fld" for="ed-de">Preço riscado</label>
        <span class="cx"><i>R$</i><input id="ed-de" inputmode="decimal" autocomplete="off" value="${e.dt}" placeholder="sem oferta" aria-describedby="ed-de-d"></span>
        <p class="fld-d" id="ed-de-d">Aparece cortado ao lado do preço, como oferta.</p>
        <div class="sw"><span><b id="ed-on-t">Aparece no site</b><small>Desligado, some da loja e continua aqui.</small></span><button type="button" role="switch" id="ed-on" aria-checked="${e.on}" aria-labelledby="ed-on-t"></button></div>
      </div>
      <div class="pv"><p class="pv-r">Como aparece no site</p><div class="pv-c" id="pv">${previa()}</div></div>
    </div>
    <label class="fld ed-dl" for="ed-d">Descrição no site</label>
    <textarea class="in" id="ed-d" rows="3" maxlength="400" aria-describedby="ed-d-d">${esc(e.d)}</textarea>
    <p class="fld-d" id="ed-d-d">Aparece quando a cliente abre o produto no site.</p>
    <p class="ed-r">Estoque por tamanho<small id="ed-tot">${totEst(e)} peças</small></p>
    <div class="ed-grade">${(b.t || ['un']).map(t => `<div class="tm${e.est[t] <= 0 ? ' zero' : ''}" id="tm-${t}"><span>${t === 'un' ? 'Unidades' : t}</span><div class="stp"><button type="button" data-m="${t}" aria-label="Tirar uma peça${t === 'un' ? '' : ' do ' + t}">−</button><output id="o-${t}">${e.est[t]}</output><button type="button" data-p="${t}" aria-label="Pôr uma peça${t === 'un' ? '' : ' no ' + t}">+</button></div></div>`).join('')}</div>
    <div class="ed-ac"><span class="ed-st">${ADM.pub[b.id] ? 'Publicado às ' + ADM.pub[b.id] : ''}</span><button type="button" class="a-sec" id="ed-desf">Desfazer</button><button type="button" class="a-pri" id="ed-salvar">Salvar e publicar</button></div>
  </div>`;
}
function previa(){
  const e = ADM.ed, p = CATALOGO.find(x => x.id === e.id), v = lerBRL(e.pt), d = lerBRL(e.dt);
  return `<span class="pv-img"><img src="assets/${p.img}" alt="">${e.on ? '' : '<em>Fora do site</em>'}</span><b>${esc(e.n) || p.n}</b><span class="pv-pr">${d > v ? `<s>${brl(d)}</s>` : ''}${isNaN(v) ? 'sem preço' : brl(v)}</span>${p.t ? `<span class="pv-t">${p.t.map(t => `<i class="${e.est[t] <= 0 ? 'x' : ''}">${t}</i>`).join('')}</span>` : ''}`;
}

function vEstoque(){
  const C = catalogoAtual(), q = ADM.q.toLowerCase(), l = C.filter(p => (p.n + ' ' + p.c).toLowerCase().includes(q));
  const tot = C.reduce((a, p) => a + totEst(p), 0), nE = C.reduce((a, p) => a + esgotados(p).length, 0), nB = C.reduce((a, p) => a + baixos(p).length, 0);
  return `<div class="a-tit"><div><p class="a-h">Estoque</p><p class="a-sub">${tot} peças em ${C.length} produtos · ${nE} ${nE === 1 ? 'tamanho esgotado' : 'tamanhos esgotados'} · ${nB} com 2 peças ou menos</p></div></div>
  <div class="es-mold"><table class="es"><caption class="sr">Peças em estoque por produto e tamanho</caption>
    <thead><tr><th scope="col">Produto</th>${G2.map(t => `<th scope="col" class="num">${t}</th>`).join('')}<th scope="col" class="num">Total</th></tr></thead>
    <tbody>${l.map(p => `<tr><th scope="row"><button type="button" data-id="${p.id}"><img src="assets/${p.img}" alt="">${p.n}</button></th>${G2.map(t => !p.t || !p.t.includes(t) ? '<td class="na"></td>' : p.est[t] <= 0 ? `<td class="num"><span class="z" aria-label="esgotado">0</span></td>` : `<td class="num${p.est[t] <= 2 ? ' bx' : ''}">${p.est[t]}</td>`).join('')}<td class="num"><b>${totEst(p)}</b></td></tr>`).join('') || `<tr><td colspan="${G2.length + 2}" class="vazio">Nenhum produto com “${esc(ADM.q)}”.</td></tr>`}</tbody>
  </table></div>
  <p class="es-leg"><span class="z">0</span>esgotado<span class="bx">2</span>2 peças ou menos<span class="na-k"></span>fora da grade do produto</p>`;
}

function vPedidos(){
  const q = ADM.q.toLowerCase(), nomes = { todos:'Todos', novo:'Novos', sep:'Separando', pronto:'Prontos', env:'Enviados' };
  const n = k => PED.filter(p => k === 'todos' || p.s === k).length;
  const l = PED.filter(p => (ADM.of === 'todos' || p.s === ADM.of) && (p.n + ' ' + p.d + ' ' + p.c).toLowerCase().includes(q))
    .sort((a, b) => (a.s === 'env') - (b.s === 'env') || (a.f ?? 99) - (b.f ?? 99));
  const perto = PED.filter(p => p.s !== 'env' && p.f != null).sort((a, b) => a.f - b.f)[0];
  const sep = PED.filter(p => p.s === 'novo' || p.s === 'sep').length;
  return `<div class="a-tit"><div><p class="a-h">Pedidos</p><p class="a-sub">Toque no nome para ver o pedido · ${sep} para separar${perto ? ` · festa mais perto: ${perto.ev}, pedido de ${perto.n}, em ${perto.f} dias${perto.s === 'pronto' ? ' (já está pronto)' : ''}` : ''}</p></div></div>
  <div class="cc cc5" role="group" aria-label="Filtrar pedidos">${Object.keys(nomes).map(k => `<button type="button" data-of="${k}" aria-pressed="${ADM.of === k}"><small>${nomes[k]}</small><b>${n(k)}</b></button>`).join('')}</div>
  <div class="pd">
    <div class="pd-cab" aria-hidden="true"><span>Cliente</span><span>Canal</span><span>Festa</span><span>Situação</span><span></span></div>
    ${l.map(p => `<div class="pd-l${ADM.abre === p.id ? ' aberto' : ''}"><button type="button" class="pd-n" data-abre="${p.id}" aria-expanded="${ADM.abre === p.id}" aria-controls="pd-det-${p.id}"><b>${p.n}<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m5 6.5 3 3 3-3"/></svg></b><small>${p.d} · ${p.h}</small></button><span class="pd-c">${p.c}</span><span class="pd-f">${p.f == null ? '<small>sem data</small>' : `${p.ev}<small class="${p.f <= 5 && p.s !== 'env' ? 'perto' : ''}">${fDia(emDias(p.f))} · em ${p.f} dias</small>`}</span><span><span class="pl ${ST[p.s][1]}">${ST[p.s][0]}</span></span><span class="pd-a">${p.s === 'env' ? '<small>Concluído</small>' : `<button type="button" class="a-sec" data-id="${p.id}">${ACAO[p.s]}</button>`}</span></div>${ADM.abre === p.id ? detPed(p) : ''}`).join('') || `<p class="vazio">Nenhum pedido ${ADM.q ? 'com “' + esc(ADM.q) + '”' : 'neste filtro'}.</p>`}
  </div>`;
}

function vSite(){
  if (!ADM.sw) ADM.sw = siteAtual();
  const s = ADM.sw;
  const sec = (t, d, corpo, k) => `<div class="st"><div class="st-l"><p class="st-t">${t}</p><p class="st-d">${d}</p></div><div class="st-p">${corpo}${k ? `<div class="st-ac"><button type="button" class="a-pri" data-salvar="${k}">Salvar e publicar</button></div>` : ''}</div></div>`;
  return `<div class="a-tit"><div><p class="a-h">Site</p><p class="a-sub">Topo e prazo do site novo · ${ADM.pubSite ? 'publicado às ' + ADM.pubSite : 'sem mudanças hoje'}</p></div><a class="a-sec" href="loja/index.html" target="_blank" rel="noopener">Abrir o site</a></div>
  ${sec('Aviso do topo', 'A faixa azul no alto de todas as páginas: frete, prazo, promoção.',
    `<label class="fld" for="s-aviso">Texto do aviso</label><input class="in" id="s-aviso" maxlength="90" value="${esc(s.aviso)}" aria-describedby="s-aviso-d"><p class="fld-d" id="s-aviso-d">Até 90 letras.</p><div class="pv-faixa" id="pv-faixa">${esc(s.aviso)}</div>`, 'aviso')}
  ${sec('Topo da página inicial', 'O que a cliente vê primeiro: o título, a frase e a foto.',
    `<label class="fld" for="s-tit">Título</label><input class="in" id="s-tit" maxlength="40" value="${esc(s.titulo)}">
     <label class="fld" for="s-fr">Frase</label><textarea class="in" id="s-fr" rows="3" maxlength="200">${esc(s.frase)}</textarea>
     <p class="fld">Foto</p><div class="fotos" role="radiogroup" aria-label="Foto do topo">${FOTOS_TOPO.map(([f, a]) => `<button type="button" role="radio" aria-checked="${s.foto === f}" data-foto="${f}"><img src="assets/${f}" alt="${a}"></button>`).join('')}</div>
     <div class="pv-topo" id="pv-topo">${pvTopo()}</div>`, 'topo')}
  ${sec('Prazo antes da festa', 'Com quantos dias antes da festa o site garante a entrega. Com menos, a cliente é levada para uma vendedora no WhatsApp.',
    `<p class="fld" id="s-pz-t">Dias de antecedência</p><div class="stp stp-g" role="group" aria-labelledby="s-pz-t"><button type="button" id="pz-m" aria-label="Um dia a menos">−</button><output id="pz">${s.prazo}</output><button type="button" id="pz-p" aria-label="Um dia a mais">+</button></div><p class="fld-d">Hoje: pedido para festa até ${fDia(emDias(s.prazo - 1))} vai para a vendedora.</p>`, 'prazo')}
  ${sec('Voltar ao original', 'Desfaz tudo o que foi mudado neste navegador: preços, estoque e topo do site.',
    `<button type="button" class="a-neg" id="s-reset">${ADM.conf ? 'Confirmar: voltar tudo ao original' : 'Voltar tudo ao original'}</button>`)}`;
}
function pvTopo(){ const s = ADM.sw, f = FOTOS_TOPO.find(x => x[0] === s.foto) || FOTOS_TOPO[0];
  return `<div><p class="pv-tt">${esc(s.titulo)}</p><p class="pv-fr">${esc(s.frase)}</p></div><img src="assets/${f[0]}" alt="">`; }

const LIGAR = {
  produtos(){
    document.querySelectorAll('[data-pf]').forEach(b => b.onclick = () => { ADM.pf = b.dataset.pf; desenharAdm(); });
    const estreito = () => $('adm').clientWidth <= 860;
    document.querySelectorAll('.pr-l').forEach(b => b.onclick = () => { ADM.sel = +b.dataset.id; ADM.ed = null; ADM.foco = true; desenharAdm(); if (estreito()){ $('adm').scrollIntoView({ block:'start', behavior:'smooth' }); $('ed-volta').focus({ preventScroll:true }); } });
    $('ed-volta').onclick = () => { ADM.foco = false; desenharAdm(); const l = document.querySelector(`.pr-l[data-id="${ADM.sel}"]`); if (l){ l.focus({ preventScroll:true }); l.scrollIntoView({ block:'center', behavior:'smooth' }); } };
    const e = ADM.ed, pv = () => $('pv').innerHTML = previa();
    $('ed-n').oninput = ev => { e.n = ev.target.value; $('ed-n-er').textContent = e.n.trim() ? '' : 'O produto precisa de um nome.'; pv(); };
    $('ed-d').oninput = ev => { e.d = ev.target.value; };
    $('ed-p').oninput = ev => { e.pt = ev.target.value; const v = lerBRL(e.pt); $('ed-p-er').textContent = isNaN(v) || v <= 0 ? 'Escreva o preço com vírgula, como 329,90.' : ''; pv(); };
    $('ed-de').oninput = ev => { e.dt = ev.target.value; pv(); };
    $('ed-on').onclick = ev => { e.on = !e.on; ev.currentTarget.setAttribute('aria-checked', e.on); pv(); };
    const passo = (t, d) => { e.est[t] = Math.max(0, e.est[t] + d); $('o-' + t).textContent = e.est[t]; $('tm-' + t).classList.toggle('zero', e.est[t] <= 0); $('ed-tot').textContent = totEst(e) + ' peças'; pv(); };
    document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => passo(b.dataset.m, -1));
    document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => passo(b.dataset.p, 1));
    $('ed-desf').onclick = () => { ADM.ed = null; desenharAdm(); };
    $('ed-salvar').onclick = () => {
      const v = lerBRL(e.pt), d = lerBRL(e.dt);
      if (!e.n.trim()){ $('ed-n-er').textContent = 'O produto precisa de um nome.'; $('ed-n').focus(); return; }
      if (isNaN(v) || v <= 0){ $('ed-p-er').textContent = 'Escreva o preço com vírgula, como 329,90.'; $('ed-p').focus(); return; }
      const D = lerPainel(); D.prod = D.prod || {}; D.prod[e.id] = { n:e.n.trim(), d:e.d.trim(), p:v, de:d > v ? d : null, on:e.on, est:e.est };
      if (!gravarPainel(D)){ toast('Não deu para salvar', 'Este navegador não deixa gravar. Tente em outra aba normal.'); return; }
      ADM.pub[e.id] = hora(); ADM.ed = null; desenharAdm();
      toast('Publicado no site', `${esc(e.n.trim())}: ${brl(v)}${e.on ? '' : ', fora do site'}. Abra o site novo e veja.`);
    };
  },
  estoque(){ document.querySelectorAll('.es th button').forEach(b => b.onclick = () => { ADM.v = 'produtos'; ADM.pf = 'todos'; ADM.sel = +b.dataset.id; ADM.ed = null; ADM.foco = true; desenharAdm(); }); },
  pedidos(){
    document.querySelectorAll('[data-of]').forEach(b => b.onclick = () => { ADM.of = b.dataset.of; desenharAdm(); });
    document.querySelectorAll('[data-abre]').forEach(b => b.onclick = () => { const id = +b.dataset.abre; ADM.abre = ADM.abre === id ? null : id; desenharAdm(); const n = document.querySelector(`[data-abre="${id}"]`); if (n) n.focus(); });
    document.querySelectorAll('.pd-a button').forEach(b => b.onclick = () => {
      const p = PED.find(x => x.id === +b.dataset.id); p.s = PROX[p.s]; desenharAdm();
      if (p.s === 'sep') toast('Vídeo do processo aberto', p.c === 'Atacado' ? 'Montar pedido de atacado: 5 passos, 6 minutos.' : 'Separar e passar o terno: 5 passos, 6 minutos.');
      if (p.s === 'env'){ const nome = p.c === 'Atacado' ? p.n : p.n.split(' ')[0]; toast('Mensagem pronta para ' + nome, 'Oi, ' + nome + '! Aqui é da Social Kids. Seu pedido já saiu e chega antes da data. Obrigada pela confiança!'); }
    });
  },
  site(){
    const s = ADM.sw;
    $('s-aviso').oninput = ev => { s.aviso = ev.target.value; $('pv-faixa').textContent = s.aviso; };
    $('s-tit').oninput = ev => { s.titulo = ev.target.value; $('pv-topo').innerHTML = pvTopo(); };
    $('s-fr').oninput = ev => { s.frase = ev.target.value; $('pv-topo').innerHTML = pvTopo(); };
    document.querySelectorAll('[data-foto]').forEach(b => b.onclick = () => { s.foto = b.dataset.foto; document.querySelectorAll('[data-foto]').forEach(x => x.setAttribute('aria-checked', x === b)); $('pv-topo').innerHTML = pvTopo(); });
    const pz = d => { s.prazo = Math.min(30, Math.max(3, s.prazo + d)); desenharAdm(); };
    $('pz-m').onclick = () => pz(-1); $('pz-p').onclick = () => pz(1);
    const CH = { aviso:['aviso'], topo:['titulo', 'frase', 'foto'], prazo:['prazo'] };
    const MSG = { aviso:'O aviso novo já está no alto do site.', topo:'O título, a frase e a foto do topo já mudaram no site.', prazo:`O site agora pede ${s.prazo} dias antes da festa.` };
    document.querySelectorAll('[data-salvar]').forEach(b => b.onclick = () => {
      const k = b.dataset.salvar, D = lerPainel(); D.site = D.site || {};
      if (k === 'topo' && !s.titulo.trim()){ toast('Falta o título', 'Escreva um título para o topo antes de publicar.'); $('s-tit').focus(); return; }
      CH[k].forEach(c => D.site[c] = s[c]);
      if (!gravarPainel(D)){ toast('Não deu para salvar', 'Este navegador não deixa gravar. Tente em outra aba normal.'); return; }
      ADM.pubSite = hora(); desenharAdm(); toast('Publicado no site', MSG[k]);
    });
    $('s-reset').onclick = () => {
      if (!ADM.conf){ ADM.conf = true; desenharAdm(); $('s-reset').focus(); return; }
      limparPainel(); Object.assign(ADM, { ed:null, sw:null, pub:{}, pubSite:'', conf:false }); desenharAdm();
      toast('Tudo voltou ao original', 'Preços, estoque e topo do site como na montagem.');
    };
  }
};
const TELAS = { produtos:vProdutos, estoque:vEstoque, pedidos:vPedidos, site:vSite };
function desenharAdm(){
  const f = $('adm-folha'); if (!f) return;
  if (ADM.v !== 'site') ADM.conf = false;
  document.querySelectorAll('.adm-nav button').forEach(b => b.dataset.v === ADM.v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  $('n-ped').textContent = PED.filter(p => p.s === 'novo' || p.s === 'sep').length;
  $('adm-q').placeholder = ADM.v === 'pedidos' ? 'Buscar cliente ou produto' : 'Buscar produto';
  f.innerHTML = TELAS[ADM.v]();
  LIGAR[ADM.v]();
}
if ($('adm')){
  document.querySelectorAll('.adm-nav button').forEach(b => b.onclick = () => { ADM.v = b.dataset.v; desenharAdm(); });
  $('adm-q').oninput = ev => { ADM.q = ev.target.value; if (ADM.v === 'site') ADM.v = 'produtos'; desenharAdm(); };
  desenharAdm();
}
let tt; function toast(t, m){ const e = $('toast'); e.innerHTML = '<b>' + t + '</b>' + m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 4200); }

/* ---------- entrada das seções, em sequência dentro de cada uma ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('vis'); io.unobserve(e.target); } }), {threshold:.12});
document.querySelectorAll('section').forEach(sec => sec.querySelectorAll('.surge').forEach((el, i) => { el.style.transitionDelay = (i * 80) + 'ms'; io.observe(el); }));
