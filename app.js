/* loja no computador: escala o iframe para a largura da moldura */
function escalarPC(){ const v=document.getElementById('vista'), f=document.getElementById('ifpc'); const s=v.clientWidth/1366; f.style.transform='scale('+s+')'; v.style.height=Math.round(1100*s*.62)+'px'; }
addEventListener('resize', escalarPC); escalarPC();

/* processos gravados (exemplo) */
const SOP = [
  {t:'Cadastrar um terno novo', s:'loja, atacado e marketplaces', d:'7 min', img:'p11879.jpg', p:['Fotografar no estúdio: frente, lado, costas e o detalhe do tecido','Escrever o título no modelo: peça, cor, tecido e grade do 02 ao 16','Lançar a grade de tamanhos com o estoque de cada um','Preço de varejo e preço de atacado','Publicar na loja e replicar no Mercado Livre, na Shopee e no TikTok Shop','Conferir se apareceu em todos']},
  {t:'Responder dúvida de tamanho', s:'WhatsApp e marketplaces', d:'4 min', img:'espelho.jpg', p:['Pedir altura e peso, não só a idade','Conferir na tabela de medidas da Social Kids','Mandar o link do terno com o tamanho já marcado','Perguntar a data do evento e confirmar o prazo']},
  {t:'Separar e passar o terno', s:'do estoque para a sacola', d:'6 min', img:'passadoria.jpg', p:['Abrir o pedido no painel e ver a data do evento','Pegar modelo, cor e tamanho e conferir com o pedido','Passar paletó, calça e colete','Dobrar no padrão e colocar na sacola da marca','Marcar como pronto no painel']},
  {t:'Montar pedido de atacado', s:'para o lojista', d:'6 min', img:'post-atacado.jpg', p:['Conferir o cadastro e o CNPJ do lojista','Separar por modelo e por grade','Contar as peças com a lista do pedido','Embalar por modelo, com etiqueta de tamanho','Marcar como pronto e avisar o lojista']},
  {t:'Enviar antes da festa', s:'Correios e transportadora', d:'3 min', img:'sacola.jpg', p:['Levar os pacotes do dia no horário combinado','Priorizar quem tem evento mais perto','Marcar como enviado no painel','A mensagem com o rastreio sai pronta para a família']},
  {t:'Gravar o reel do produto', s:'Instagram e TikTok Shop', d:'4 min', img:'verde-menta.jpg', p:['Criança vestindo peça por peça: camisa, suspensório, gravata, blazer','Mostrar o detalhe do tecido e o caimento','Falar o modelo, a cor e os tamanhos','Marcar o produto no vídeo e postar no horário da semana']}
];
let sopAt=0;
function desenharSOP(){
  document.getElementById('sop-lista').innerHTML = SOP.map((x,i)=>`<button class="sop-it ${i===sopAt?'on':''}" data-i="${i}"><span class="ic">${String(i+1).padStart(2,'0')}</span><span><b>${x.t}</b><small>${x.s}</small></span><span class="dur">${x.d}</span></button>`).join('');
  const x=SOP[sopAt];
  document.getElementById('sop-det').innerHTML = `<div class="vid"><img src="assets/${x.img}" alt=""><div class="play"><span></span></div><div class="tt">${x.t}</div></div><div class="passos"><h4>Passo a passo escrito</h4><ol>${x.p.map(p=>`<li>${p}</li>`).join('')}</ol></div><div class="pe">Vídeo gravado na loja, com a tela e as mãos de quem faz. A pessoa nova assiste e segue a lista.</div>`;
  document.querySelectorAll('.sop-it').forEach(b=>b.onclick=()=>{sopAt=+b.dataset.i;desenharSOP();});
}
desenharSOP();

/* painel de demonstração (dados fictícios) */
const COLS=[['novo','Novos'],['sep','Separando'],['pronto','Pronto para enviar'],['env','Enviado']];
const CAN={site:['Loja online','c-site'],atc:['Atacado','c-atc'],shp:['Shopee','c-shp'],ml:['Mercado Livre','c-ml'],tts:['TikTok Shop','c-tts'],wa:['WhatsApp','c-wa']};
const P=[
  {id:1,n:'Mariana L.',c:'site',d:'Terno completo azul royal · tam. 08 · casamento dia 19',h:'09:10',s:'novo'},
  {id:2,n:'Loja Pequenos Passos',c:'atc',d:'Atacado · 24 peças, grade 04 ao 14',h:'08:52',s:'novo'},
  {id:3,n:'Camila R.',c:'ml',d:'Terno azul marinho · tam. 06 · formatura dia 17',h:'08:31',s:'novo'},
  {id:4,n:'Beatriz S.',c:'tts',d:'Terno verde menta · tam. 10',h:'08:05',s:'sep'},
  {id:5,n:'Fernanda A.',c:'wa',d:'Pai e filho · retirada na loja',h:'07:48',s:'pronto'},
  {id:6,n:'Juliana M.',c:'shp',d:'Suspensório + gravata borboleta',h:'07:20',s:'pronto'},
  {id:7,n:'Patrícia C.',c:'site',d:'Colete e calça bege · tam. 04 · batizado',h:'ontem',s:'env'}
];
const prox={novo:'sep',sep:'pronto',pronto:'env',env:'env'};
const acao={novo:'Começar a separar',sep:'Marcar pronto',pronto:'Enviar',env:'Enviado'};
function desenhar(){
  document.getElementById('colunas').innerHTML = COLS.map(([k,nome])=>{const it=P.filter(p=>p.s===k);return `<div class="colu"><h4>${nome}<b>${it.length}</b></h4>${it.map(p=>`<div class="cartao" data-id="${p.id}"><div class="t">${p.n}<small>${p.h}</small></div><p>${p.d}</p><span class="chip ${CAN[p.c][1]}">${CAN[p.c][0]}</span><div class="acao">${p.s==='env'?'Concluído':acao[p.s]+' →'}</div></div>`).join('')}</div>`;}).join('');
  document.getElementById('k-sep').textContent=P.filter(p=>p.s==='novo'||p.s==='sep').length;
  document.getElementById('k-pronto').textContent=P.filter(p=>p.s==='pronto').length;
  document.getElementById('k-env').textContent=P.filter(p=>p.s==='env').length;
  document.querySelectorAll('.cartao').forEach(c=>c.onclick=()=>{const p=P.find(x=>x.id==c.dataset.id);if(p.s==='env')return;p.s=prox[p.s];desenhar();
    if(p.s==='sep')toast('Processo aberto', p.c==='atc'?'Montar pedido de atacado: 5 passos, vídeo de 6 min.':'Separar e passar o terno: 5 passos, vídeo de 6 min.');
    if(p.s==='env'){const nome=p.c==='atc'?p.n:p.n.split(' ')[0];toast('Mensagem pronta para '+nome,'Oi, '+nome+'! Aqui é da Social Kids. Seu pedido já foi enviado e chega antes da data. Obrigada pela confiança!');}});
}
let tt;function toast(t,m){const e=document.getElementById('toast');e.innerHTML='<b>'+t+'</b>'+m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),4200);}
desenhar();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target);}}),{threshold:.1});
document.querySelectorAll('.surge').forEach(el=>io.observe(el));
