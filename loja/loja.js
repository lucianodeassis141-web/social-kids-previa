/* Loja demonstrativa da Social Kids. Produtos, fotos e preços do site em 08/12/2026. Compra simulada. */
const G = ['04','06','08','10','12','14','16'];
const G2 = ['02','04','06','08','10','12','14','16'];
const P=[
 {id:1,n:'Terno completo Azul Royal',m:'Paletó, calça e colete · microfibra',c:'Ternos completos',p:349.90,img:'p11879.jpg',tg:'3 peças',t:G},
 {id:2,n:'Terno completo Azul Marinho',m:'Paletó, calça e colete · microfibra',c:'Ternos completos',p:349.90,img:'p11795.jpg',tg:'3 peças',t:G},
 {id:3,n:'Terno completo Azul Bebê',m:'Paletó, calça e colete · microfibra',c:'Ternos completos',p:349.90,img:'p11766.jpg',t:G},
 {id:4,n:'Terno completo Bege',m:'Paletó, calça e colete · microfibra',c:'Ternos completos',p:349.90,img:'p11736.jpg',t:G},
 {id:5,n:'Terno completo Preto',m:'Paletó, calça e colete · microfibra',c:'Ternos completos',p:349.90,img:'p11824.jpg',t:G},
 {id:6,n:'Terno completo Índico',m:'Paletó, calça e colete · microfibra',c:'Ternos completos',p:349.90,de:799.80,img:'p12058.jpg',tg:'Oferta',t:G2},
 {id:7,n:'Terno Verde Menta',m:'Calça e paletó · microfibra',c:'Calça e paletó',p:349.90,img:'p11467.jpg',t:G},
 {id:8,n:'Terno Cinza Claro',m:'Calça e paletó · microfibra',c:'Calça e paletó',p:299.90,img:'p11185.jpg',t:G},
 {id:9,n:'Colete e calça Azul Royal',m:'Microfibra · do 04 ao 16',c:'Colete e calça',p:199.90,img:'p11558.jpg',t:G},
 {id:10,n:'Colete e calça Preto',m:'Microfibra · do 04 ao 16',c:'Colete e calça',p:199.90,img:'p11526.jpg',t:G},
 {id:11,n:'Colete e calça Azul Bebê',m:'Microfibra · do 04 ao 16',c:'Colete e calça',p:199.90,img:'p11591.jpg',t:G},
 {id:12,n:'Colete e calça Azul Marinho',m:'Microfibra · do 04 ao 16',c:'Colete e calça',p:199.90,img:'p11496.jpg',t:G},
 {id:13,n:'Camisa social manga longa Azul Claro',m:'Camisa',c:'Camisas e calças',p:89.90,img:'p10276.jpg',t:G2},
 {id:14,n:'Calça de sarja Preta',m:'Sarja',c:'Camisas e calças',p:149.90,img:'p11412.jpg',t:G},
 {id:15,n:'Suspensório infantil',m:'Acessório · várias cores',c:'Acessórios',p:24.99,img:'p10707.jpg'},
 {id:16,n:'Gravata borboleta',m:'Acessório · várias cores',c:'Acessórios',p:14.99,img:'p10609.jpg'}
];
/* tabela de exemplo: tamanho pela altura, um acima se o peso passar do limite */
const TAB=[['02',95,16],['04',108,20],['06',120,25],['08',132,31],['10',144,38],['12',154,45],['14',164,53],['16',176,64]];
let sugerido=null;
const sac=[];
const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const cats=['Tudo',...new Set(P.map(p=>p.c))];
let cat='Tudo';
const $=id=>document.getElementById(id);
function desenharCats(){$('cats').innerHTML=cats.map(c=>`<button class="${c===cat?'on':''}" data-c="${c}">${c}</button>`).join('');document.querySelectorAll('#cats button').forEach(b=>b.onclick=()=>{cat=b.dataset.c;desenharCats();desenhar();});}
function desenhar(){const q=($('q').value||'').toLowerCase();const l=P.filter(p=>(cat==='Tudo'||p.c===cat)&&(p.n+' '+p.m).toLowerCase().includes(q));
 $('grade').innerHTML=l.map(p=>`<div class="prod"><button class="im" data-ver="${p.id}"><img src="../assets/${p.img}" alt="${p.n}" loading="lazy">${p.tg?`<span class="tg">${p.tg}</span>`:''}</button><div class="mc">${p.m}</div><h3>${p.n}</h3><div class="pr">${p.de?`<s>${brl(p.de)}</s>`:''}${brl(p.p)}<small>no Pix, cartão ou boleto</small></div><button class="add" data-ver="${p.id}">${p.t?'Escolher tamanho':'Colocar na sacola'}</button></div>`).join('');
 document.querySelectorAll('[data-ver]').forEach(b=>b.onclick=()=>{const p=P.find(x=>x.id===+b.dataset.ver);if(!p.t&&b.classList.contains('add')){add(p.id,null);return;}ver(p.id);});}
function add(id,t){const p=P.find(x=>x.id===id);const k=sac.find(x=>x.id===id&&x.t===t);if(k)k.q++;else sac.push({id,t,q:1});atual();toast('Na sacola: '+p.n+(t?' · tam. '+t:''));}
function atual(){let tot=0,n=0;const l=sac.filter(x=>x.q>0);
 $('itens').innerHTML=l.length?l.map((x,i)=>{const p=P.find(y=>y.id===x.id);tot+=p.p*x.q;n+=x.q;return `<div class="item"><img src="../assets/${p.img}" alt=""><div>${p.n}${x.t?`<br><small>Tamanho ${x.t}</small>`:''}<div class="q"><button data-m="${sac.indexOf(x)}">-</button>${x.q}<button data-p="${sac.indexOf(x)}">+</button></div></div><b>${brl(p.p*x.q)}</b></div>`}).join(''):'<div class="vazio">Sua sacola está vazia.</div>';
 $('tot').textContent=brl(tot);$('cont').textContent=n;
 document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{sac[+b.dataset.m].q--;atual();});document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{sac[+b.dataset.p].q++;atual();});}
function ver(id){const p=P.find(x=>x.id===id);let tam=p.t&&sugerido&&p.t.includes(sugerido)?sugerido:null;
 $('pp').innerHTML=`<img src="../assets/${p.img}" alt=""><h4>${p.n}</h4><div class="pr">${p.de?`<s>${brl(p.de)}</s>`:''}${brl(p.p)}</div><p>${p.m}</p>`+
 (p.t?`<div class="rotulo"><span>Tamanho</span><button id="pp-tam">Descubra o tamanho</button></div><div class="tams" id="tams">${p.t.map(t=>`<button data-t="${t}" class="${t===tam?'on':''} ${t===sugerido?'sug':''}">${t}</button>`).join('')}</div>${sugerido?`<p style="font-size:13px;margin:8px 0 0">Tamanho sugerido para a sua criança: <b>${sugerido}</b></p>`:''}`:'')+
 `<div class="rotulo"><span>Data do evento</span></div><div class="evento"><input type="date" id="pp-data"></div><div class="prazo" id="pp-prazo"></div>`+
 `<ul><li>Envio para todo o Brasil ou retirada em Paraguaçu/MG</li><li>Dúvida de tamanho? Fale com uma vendedora no WhatsApp</li></ul><button class="fin" id="pp-add">Colocar na sacola</button>`;
 document.querySelectorAll('#tams button').forEach(b=>b.onclick=()=>{tam=b.dataset.t;document.querySelectorAll('#tams button').forEach(x=>x.classList.toggle('on',x===b));});
 if($('pp-tam'))$('pp-tam').onclick=()=>abrir('gav-tam');
 $('pp-data').onchange=e=>{const d=new Date(e.target.value+'T12:00:00');const dias=Math.round((d-new Date())/864e5);const el=$('pp-prazo');
  if(isNaN(dias)){el.className='prazo';return;}
  if(dias>=8){el.className='prazo ok';el.textContent='Pedido feito hoje chega antes da festa (prazo de exemplo).';}
  else{el.className='prazo ap';el.textContent='Prazo apertado. Fale com uma vendedora para ver o envio expresso (prazo de exemplo).';}};
 $('pp-add').onclick=()=>{if(p.t&&!tam){toast('Escolha o tamanho primeiro');return;}add(id,tam);abrir('gav-sac');};
 abrir('gav-prod');}
function calcular(){const alt=+$('t-alt').value,peso=+$('t-peso').value,idade=+$('t-idade').value;const r=$('t-res');
 if(!alt){toast('Informe a altura da criança');return;}
 let i=TAB.findIndex(x=>alt<=x[1]);if(i<0)i=TAB.length-1;
 const pesado=peso&&peso>TAB[i][2]&&i<TAB.length-1;if(pesado)i++;
 sugerido=TAB[i][0];
 r.className='res on';r.innerHTML=`<span style="font-size:13px;font-weight:600">Tamanho sugerido</span><b>${sugerido}</b><p>Para ${alt} cm${peso?' e '+peso+' kg':''}${idade?', '+idade+' anos':''}.${pesado?' Subimos um número pelo peso, para o terno vestir com conforto.':''} Na hora de escolher o terno, este tamanho já vem marcado.</p>`;}
function abrir(g){document.querySelectorAll('.gav').forEach(x=>x.classList.remove('on'));$(g).classList.add('on');$('veu').classList.add('on');}
function fechar(){document.querySelectorAll('.gav').forEach(x=>x.classList.remove('on'));$('veu').classList.remove('on');}
$('abrir-sac').onclick=()=>abrir('gav-sac');
document.querySelectorAll('[data-tam]').forEach(b=>b.onclick=()=>abrir('gav-tam'));
$('t-calc').onclick=calcular;
$('btn-lojista').onclick=()=>toast('Na loja real, aqui abre o cadastro do lojista com CNPJ e a tabela de atacado.');
$('veu').onclick=fechar;document.querySelectorAll('[data-fechar]').forEach(b=>b.onclick=fechar);
$('q').oninput=desenhar;
$('fin').onclick=()=>{if(!sac.some(x=>x.q>0)){toast('Escolha um produto primeiro');return;}toast('Na loja real, aqui entra o pagamento por Pix, cartão ou boleto. Nesta demonstração o pedido não é enviado.');};
let tt;function toast(m){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2800);}
$('achar').onsubmit=e=>{e.preventDefault();const alt=+$('h-alt').value,peso=+$('h-peso').value;if(!alt){toast('Informe a altura da criança');return;}
 let i=TAB.findIndex(x=>alt<=x[1]);if(i<0)i=TAB.length-1;const pesado=peso&&peso>TAB[i][2]&&i<TAB.length-1;if(pesado)i++;sugerido=TAB[i][0];
 $('t-alt').value=alt;if(peso)$('t-peso').value=peso;
 $('h-res').innerHTML=`<span class="n">${sugerido}</span><p>Tamanho sugerido para ${alt} cm${peso?' e '+peso+' kg':''}.${pesado?' Subimos um número pelo peso.':''} Ele já vem marcado em cada terno. <a href="#produtos">Ver os ternos</a></p>`;};
desenharCats();desenhar();atual();
/* entrada dos produtos e das faixas ao rolar */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:700,easing:'cubic-bezier(.16,1,.3,1)',delay:(e.target.dataset.i||0)*70,fill:'backwards'});io.unobserve(e.target);}}),{threshold:.1});
 const vigiar=()=>document.querySelectorAll('.prod,.tam-faixa .wrap>*,.lojista .wrap>*,.sobre .wrap>*,.selos>div').forEach((el,i)=>{if(!el.dataset.v){el.dataset.v=1;el.dataset.i=i%4;io.observe(el);}});vigiar();new MutationObserver(vigiar).observe($('grade'),{childList:true});}
