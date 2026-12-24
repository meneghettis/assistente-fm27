// Lê e grava táticas .tac do FM27 Mobile. Códigos conferidos com uma tática real e com as 22 prontas do save.
// Cada instrução é um grupo de bits com só um ligado: [palavra, bit inicial, opções na ordem do arquivo, conferidas na tela]
const TI={
 linha:['Linha defensiva','Defesa',0,14,['Baixa','Equilibrada','Alta']],
 pressao:['Pressão','Defesa',0,7,['Ficar atrás','Meio-campo','Todo o lado']],
 desarme:['Desarme','Defesa',0,4,['Normal','Cauteloso','Convicto']],
 fora:['Defesa em linha','Defesa',0,10,['Não','Sim']],
 perder:['Perder tempo','Defesa',1,6,['Não','Sim']],
 passe:['Estilo de passe','Ataque',0,0,['Misto','Curto','Directo','Longo']],
 foco:['Foco do passe','Ataque',0,19,['À esquerda','Centro','À direita','Ambos os flancos','Misto']],
 gr:['Distribuição pelo guarda-redes','Ataque',1,17,['Curto','Misto','Longo']],
 largura:['Largura','Esquema',1,14,['Aberta','Equilibrada','Apertada']],
 ritmo:['Ritmo de passe','Esquema',1,3,['Lento','Normal','Rápido']],
 liberdade:['Liberdade criativa','Esquema',1,0,['Disciplinada','Equilibrada','Expressividade']]};
const TT=['Antec. cruzamentos','Proc. sobreposições','Rematar à vista','Levar até à área','Enfrentar defesa','Passes a rasgar'];
const TR={1:'GRL',4:'A',5:'DC',13:'AI',16:'MRB',18:'CJA',24:'AP'};
function tacHead(v){const t=new TextDecoder(),n=v.getUint32(0,true);if(n<1||n>80)throw Error('nome');const o=4+n,m=v.getUint32(o,true);if(m<1||m>120)throw Error('nome');
 return{name:t.decode(new Uint8Array(v.buffer,4,n)),full:t.decode(new Uint8Array(v.buffer,o+4,m)),end:o+4+m}}
function readTac(buf){
 const d=new Uint8Array(buf),v=new DataView(buf),h=tacHead(v);
 // onze bytes 0x12 fecham as instruções; as duas palavras do time ficam 104 bytes antes
 let k=-1;for(let i=h.end+104;i<d.length-60;i++){let z=0;while(z<11&&d[i+z]===0x12)z++;if(z===11){k=i;break}}
 if(k<0)throw Error('Não reconheci as instruções desta tática.');
 const at=k-104,w=[v.getUint32(at,true),v.getUint32(at+8,true)],c={};
 for(const id in TI){const[,,q,b,o]=TI[id],on=o.map((_,i)=>w[q]>>>(b+i)&1);if(on.reduce((a,x)=>a+x,0)!==1)throw Error('Instrução desconhecida: '+TI[id][0]);c[id]=on.indexOf(1)}
 c.terco=TT.map((_,i)=>w[1]>>>(8+i)&1);
 const roles=[];for(let i=k+11,z=0;z<11;z++,i+=3)roles.push(v.getUint16(i,true));
 const f=(h.full.match(/^[\d-]+/)||[''])[0];
 // listas de batedores: onze vagas por lista, logo depois da segunda formação
 let p=k+11+33;while(p<d.length&&d[p]!==0)p++;p+=17;const pen=[];if(p+44<=d.length)for(let i=0;i<11;i++)pen.push(v.getUint32(p+4*i,true));
 return{name:h.name,form:f,cfg:c,roles,at,pen,penAt:p}}
function writeTac(buf,cfg,name,pen){
 const v0=new DataView(buf),h=tacHead(v0),r=readTac(buf),b=new Uint8Array(buf.slice(0)),v=new DataView(b.buffer);
 const w=[v.getUint32(r.at,true),v.getUint32(r.at+8,true)];
 for(const id in TI){const[,,q,s,o]=TI[id];o.forEach((_,i)=>{w[q]&=~(1<<(s+i))});w[q]|=1<<(s+cfg[id])}
 TT.forEach((_,i)=>{w[1]&=~(1<<(8+i));if(cfg.terco[i])w[1]|=1<<(8+i)});
 v.setUint32(r.at,w[0]>>>0,true);v.setUint32(r.at+8,w[1]>>>0,true);
 if(pen&&pen.length===5&&r.pen.length)pen.forEach((x,i)=>v.setUint32(r.penAt+4*i,x,true));
 const e=new TextEncoder(),s=t=>{const x=e.encode(t),o=new Uint8Array(4+x.length);new DataView(o.buffer).setUint32(0,x.length,true);o.set(x,4);return o};
 const A=s(name),B=s(h.full.replace(h.name,name)),C=b.subarray(h.end),o=new Uint8Array(A.length+B.length+C.length);o.set(A);o.set(B,A.length);o.set(C,A.length+B.length);return o}
// troca só o nome da tática, sem mexer em mais nada
function renTac(buf,name){const h=tacHead(new DataView(buf)),e=new TextEncoder(),p=t=>{const x=e.encode(t),o=new Uint8Array(4+x.length);new DataView(o.buffer).setUint32(0,x.length,true);o.set(x,4);return o},A=p(name),B=p(h.full.replace(h.name,name)),C=new Uint8Array(buf).subarray(h.end),o=new Uint8Array(A.length+B.length+C.length);o.set(A);o.set(B,A.length);o.set(C,A.length+B.length);return o}
if(typeof module!=='undefined')module.exports={readTac,writeTac,renTac,TI,TT};
