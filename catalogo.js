/* Catálogo da Social Kids, lido pela loja e pelo painel.
   Produtos, fotos e preços do site em 08/12/2026. O estoque é de demonstração.
   O que a equipe muda no painel fica gravado neste navegador e a loja lê na hora. */
const G = ['04','06','08','10','12','14','16'];
const G2 = ['02','04','06','08','10','12','14','16'];
const CATALOGO = [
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
/* ficha de cada produto: cor, tecido e ocasião vêm do site da Social Kids (08/12/2026); a descrição foi reescrita a partir da de lá */
const FICHA = {
 1:['Azul Royal','Microfibra','Paletó, calça e colete em microfibra azul royal. O terno completo para ele chegar impecável no casamento, na formatura ou no batizado.'],
 2:['Azul Marinho','Microfibra','Paletó, calça e colete em microfibra azul marinho. O clássico que vai bem em qualquer festa, do batizado à formatura.'],
 3:['Azul Bebê','Microfibra','Paletó, calça e colete em microfibra azul bebê. Um tom claro e delicado para batizado e casamento de dia.'],
 4:['Bege','Microfibra','Paletó, calça e colete em microfibra bege. Cor clara que fica linda em casamento de dia e festa ao ar livre.'],
 5:['Preto','Microfibra','Paletó, calça e colete em microfibra preta. Para formatura e casamento à noite, com caimento de alfaiataria.'],
 6:['Índico','Microfibra','Paletó, calça e colete em microfibra. O índico é um azul profundo que foge do comum, para ele se destacar na festa. Do 02 ao 16.'],
 7:['Verde Menta','Microfibra','Calça e paletó em microfibra verde menta. Um look refinado e diferente para casamento e aniversário.'],
 8:['Cinza Claro','Microfibra','Calça e paletó em microfibra cinza claro. O colete é vendido separado.'],
 9:['Azul Royal','Microfibra','Colete e calça em microfibra azul royal: arrumado sem o paletó, prático para batizado, aniversário e festa de dia.'],
 10:['Preto','Microfibra','Colete e calça em microfibra preta: arrumado sem o paletó, prático para formatura e festa de família.'],
 11:['Azul Bebê','Microfibra','Colete e calça em microfibra azul bebê: arrumado sem o paletó, prático para batizado e festa de dia.'],
 12:['Azul Marinho','Microfibra','Colete e calça em microfibra azul marinho: arrumado sem o paletó, combina com camisa branca ou azul.'],
 13:['Azul Claro','Poliéster','Camisa social de manga longa azul claro. Vai por baixo de todos os ternos e coletes da Social Kids.'],
 14:['Preto','Sarja','Calça de sarja preta, macia e resistente. Vai com colete, suspensório ou camisa social.'],
 15:['16 cores','Poliéster e látex','Suspensório infantil em 16 cores. Não acompanha a gravata.'],
 16:['8 cores','','Gravata borboleta em 8 cores, para fechar o look com o terno, o colete ou o suspensório.']
};
CATALOGO.forEach(p => { const f = FICHA[p.id]; p.cor = f[0]; p.tec = f[1]; p.d = f[2]; p.oc = 'Social'; });
/* estoque de demonstração, na ordem da grade de cada produto (acessório: unidades) */
const ESTOQUE_DEMO = {
 1:[4,5,6,5,4,3,3], 2:[3,4,5,4,4,3,3], 3:[3,3,4,3,3,3,2], 4:[3,4,4,3,3,3,3], 5:[3,4,0,4,3,3,3],
 6:[2,3,4,4,3,3,3,3], 7:[3,3,4,3,3,3,3], 8:[3,3,4,3,3,3,3], 9:[4,5,5,0,4,3,3], 10:[5,5,6,5,4,3,3],
 11:[3,4,4,4,3,3,3], 12:[4,4,5,4,4,3,1], 13:[6,6,7,7,6,5,4,4], 14:[5,6,6,5,5,4,3], 15:[18], 16:[40]
};
const SITE_PADRAO = {
 aviso:'Ternos infantis do 02 ao 16 · Enviamos para todo o Brasil',
 titulo:'Elegância não tem idade.',
 frase:'Ternos infantis do 02 ao 16, feitos pela Social Kids em Paraguaçu/MG. Ache o tamanho agora e receba antes da festa.',
 foto:'hd-pai-ajusta.jpg',
 prazo:8
};
const FOTOS_TOPO = [
 ['hd-pai-ajusta.jpg','Pai ajudando o filho a vestir o paletó'],
 ['hd-rindo-caramelo.jpg','Menino rindo de terno caramelo'],
 ['hd-pai-royal.jpg','Pai e filho de terno azul na loja']
];
const CHAVE_PAINEL = 'sk-painel-1';
function lerPainel(){ try { return JSON.parse(localStorage.getItem(CHAVE_PAINEL)) || {}; } catch (e) { return {}; } }
function gravarPainel(d){ try { localStorage.setItem(CHAVE_PAINEL, JSON.stringify(d)); return true; } catch (e) { return false; } }
function limparPainel(){ try { localStorage.removeItem(CHAVE_PAINEL); } catch (e) {} }
function estoquePadrao(p){ const v = ESTOQUE_DEMO[p.id] || []; const o = {}; (p.t || ['un']).forEach((t, i) => o[t] = v[i] ?? 0); return o; }
/* nome e descrição podem vir do painel: saem já escapados para entrar no HTML */
const escH = t => String(t).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const PECAS = { 'Ternos completos':'Paletó, calça e colete', 'Calça e paletó':'Calça e paletó', 'Colete e calça':'Colete e calça' };
/* catálogo com as mudanças do painel aplicadas */
function catalogoAtual(){
  const d = (lerPainel().prod) || {};
  return CATALOGO.map(p => { const o = d[p.id] || {};
    return Object.assign({}, p, { n: escH(o.n || p.n), d: escH(o.d ?? p.d), p: o.p ?? p.p, de: o.de === undefined ? p.de : o.de, on: o.on !== false, est: Object.assign(estoquePadrao(p), o.est) }); });
}
function siteAtual(){ return Object.assign({}, SITE_PADRAO, lerPainel().site); }
const brl = v => v.toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
